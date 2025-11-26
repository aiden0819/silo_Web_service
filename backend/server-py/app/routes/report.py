from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from datetime import datetime
import logging

from src.db.db import Database
from src.db.dto.report import ReportRequestDTO, ReportResponseDTO, ReportTrainRequestDTO
from src.db.schemas.user_map_feedback import UserMapFeedBack, EvaluationScores, UserMapFeedBackData
from src.db.schemas.user_map import Diagnosis
from src.db.service.user_map import UserMapService
from src.llm_report import generate_ai_feedback # Assuming this function exists

logger = logging.getLogger(__name__)

db = Database()
router = APIRouter()

def get_db():
    with db.session() as session:
        yield session

@router.post("/report_first")
async def create_report(
    report_request: ReportRequestDTO,
    db_session: Session = Depends(get_db),
    is_embed: bool = Query(False, description="임베딩 사용 여부 (query param)")
):
    try:
        user_map = UserMapService(db_session).get_user_map_by_user_id(report_request.user_id)
        if not user_map:
            raise HTTPException(status_code=404, detail="UserMap not found")
        usermap_id = user_map.id
        
        diagnosis_dict = report_request.diagnosis.model_dump()
        scores_dict = report_request.evaluation_scores.model_dump()
        
        # 재활 강도 분류 로직
        total_score = report_request.diagnosis.score
        goal = report_request.diagnosis.objective
        
        intensity = ""
        if total_score <= 25:
            if goal <= 1:
                intensity = "차근차근"
            else:
                intensity = "깡총깡총"
        elif 25 < total_score <= 50:
            if goal <=2:
                intensity = "차근차근"
            else:
                intensity = "깡총깡총"
        elif total_score > 50:
            if goal <= 2:
                intensity = "차근차근"
            else:
                intensity = "깡총깡총"
        report_request.diagnosis.intensity = intensity
        # 2. llm_report를 실행하여 AI 피드백 받아오기
        ai_feedback_content = generate_ai_feedback(
            diagnosis_data = diagnosis_dict,
            evaluation_scores_data = scores_dict,
            is_embed=is_embed
        )

        # 3. UserMapFeedBackData에 종합적인 결과 저장
        feedback_data_dict = {
            "user_id": report_request.user_id,
            "is_diagnosis": True, # is_diagnosis로 전달
            "time_stamp": str(datetime.now().isoformat()), # ISO format string으로 변환
            "ai_feedback": ai_feedback_content,
            "scores": report_request.evaluation_scores.dict(), # scores로 전달
            "diagnosis": report_request.diagnosis.dict(),
        }
        
        usermap_feedback_data = UserMapFeedBackData(**feedback_data_dict)

        # 4. UserMapFeedBack을 DB에 적재
        new_feedback = UserMapFeedBack(
            usermap_id=usermap_id,
            progress_log_id=None, # 이 예시에서는 progress_log_id를 사용하지 않음
            data=usermap_feedback_data.dict()
        )
        db_session.add(new_feedback)
        db_session.commit()
        db_session.refresh(new_feedback)

        return ReportResponseDTO(
            ai_feedback=ai_feedback_content,
            diagnosis=report_request.diagnosis,
            evaluation_scores=report_request.evaluation_scores,
            time_stamp=datetime.now()
        )

    except HTTPException as e:
        raise e
    except Exception as e:
        logger.error(f"Error creating report_first: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {e}")


@router.post("/report_train")
async def report_train(
    train_request: ReportTrainRequestDTO,
    db_session: Session = Depends(get_db),
    is_embed: bool = Query(False, description="임베딩 사용 여부 (query param)"),
):
    try:
        user_map = UserMapService(db_session).get_user_map_by_user_id(train_request.user_id)
        if not user_map:
            raise HTTPException(status_code=404, detail="UserMap not found")

        # 1. 유저맵의 가장 마지막 피드백 불러오기
        latest_feedback = (
            db_session.query(UserMapFeedBack)
            .filter(UserMapFeedBack.usermap_id == user_map.id)
            .order_by(UserMapFeedBack.created_at.desc())
            .first()
        )

        if not latest_feedback or not latest_feedback.data:
            raise HTTPException(status_code=404, detail="No existing feedback")

        # 2. ai 피드백과 현재 점수 불러오기
        feedback_data = UserMapFeedBackData(**latest_feedback.data)
        current_scores = feedback_data.evaluation

        # 3) 기존 점수에 합산
        score_fields = ["ddaram", "ssro", "aladg", "ermdg"]
        score_sum = 0.0
        for f in score_fields:
            score_val = getattr(train_request, f, None)
            if score_val is not None:
                old = getattr(current_scores, f, 0) or 0
                try:
                    new_val = float(old) + float(score_val)
                    setattr(current_scores, f, new_val)
                    score_sum += float(score_val)
                except Exception:
                    # 오류 무시
                    continue

        # 4. active_score 합산
        if getattr(train_request, "active_score", None) is not None:
            try:
                prev_active = getattr(current_scores, "active_score", 0) or 0
                current_scores.active_score = float(prev_active) + float(train_request.active_score)
            except Exception:
                pass

        # 5 overall 점수 업데이트
        try:
            current_scores.overall = max(0.0, float(current_scores.overall) + score_sum)
        except Exception as e:
            print(f"{e}")
            pass

        # 6.LLM 피드백 재생성
        diagnosis_dict = feedback_data.diagnosis or {}
        scores_dict = current_scores.model_dump() if hasattr(current_scores, "model_dump") else dict(current_scores)

        ai_feedback_content = generate_ai_feedback(
            diagnosis_data=diagnosis_dict,
            evaluation_scores_data=scores_dict,
            is_embed=is_embed,
        )

        feedback_data_dict = {
            "user_id": train_request.user_id,
            "is_diagnosis": True,
            "time_stamp": str(datetime.now().isoformat()),
            "ai_feedback": ai_feedback_content,
            "scores": scores_dict,
            "diagnosis": diagnosis_dict, 
        }

        usermap_feedback_data = UserMapFeedBackData(**feedback_data_dict)

        new_feedback = UserMapFeedBack(
            usermap_id=user_map.id,
            progress_log_id=None,
            data=usermap_feedback_data.dict(),
        )
        db_session.add(new_feedback)
        db_session.commit()
        db_session.refresh(new_feedback)

        return ReportResponseDTO(
            ai_feedback=ai_feedback_content,
            diagnosis=diagnosis_dict,
            evaluation_scores=current_scores,
            time_stamp=datetime.now(),
        )
    

    except HTTPException as e:
        raise e
    except Exception as e:
        logger.error(f"Error creating report_train: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {e}")
