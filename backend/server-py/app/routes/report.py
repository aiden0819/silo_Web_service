from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from datetime import datetime
import logging

from ..src.db.db import Database
from ..src.db.dto.report import ReportDTO
from ..src.db.schemas.user_map_feedback import UserMapFeedBack, EvaluationScores, UserMapFeedBackData
from ..src.db.schemas.user_map import Diagnosis
from ..src.db.service.user_map import UserMapService
from ..src.llm_report import generate_ai_feedback # Assuming this function exists


logger = logging.getLogger(__name__)

db = Database()
router = APIRouter()

def get_db():
    with db.session() as session:
        yield session

@router.post("/report")
async def create_report(
    report_request: ReportDTO,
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
            "diagnosis": report_request.diagnosis.dict()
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

        return {"message": "Report created successfully", "feedback_id": new_feedback.id}

    except HTTPException as e:
        raise e
    except Exception as e:
        logger.error(f"Error creating report: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {e}")