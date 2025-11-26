from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from src.db.db import Database
from src.db.dto.home import HomeResponseDTO
from src.db.schemas.user_map import UserMapData
from src.db.schemas.progress_log import ProgressLog, ProgressLogData, EvaluationScores
from src.db.schemas.user_map_feedback import UserMapFeedBack, UserMapFeedBackData
from src.db.service.user_map import UserMapService

router = APIRouter()
db = Database()


def get_db():
    with db.session() as session:
        yield session


@router.get("/home", response_model=HomeResponseDTO)
def get_home_data(
    user_id: int = Query(..., description="조회할 사용자 ID"),
    db_session: Session = Depends(get_db),
):
    user_map_service = UserMapService(db_session)
    user_map = user_map_service.get_user_map_by_user_id(user_id)

    if not user_map or not user_map.data:
        raise HTTPException(status_code=404, detail="User map data not found")

    user_map_data = UserMapData(**user_map.data)

    recent_progress_log = (
        db_session.query(ProgressLog)
        .filter(ProgressLog.user_id == user_id)
        .order_by(ProgressLog.started_at.desc())
        .first()
    )

    if not recent_progress_log or not recent_progress_log.data:
        raise HTTPException(status_code=404, detail="Recent progress log not found")

    progress_log_data = ProgressLogData(recent_progress_log.data)

    if progress_log_data.is_diagnosis and progress_log_data.evaluation:
        recent_score = progress_log_data.evaluation
    elif progress_log_data.roadmap and progress_log_data.roadmap.evaluation:
        recent_score = progress_log_data.roadmap.evaluation
    else:
        raise HTTPException(status_code=404, detail="Evaluation scores not available")

    # Ensure recent_score is an EvaluationScores instance (Pydantic model)
    if not isinstance(recent_score, EvaluationScores):
        if isinstance(recent_score, dict):
            recent_score = EvaluationScores(**recent_score)
        else:
            # Convert other types to dict and then to EvaluationScores
            recent_score = EvaluationScores(**recent_score.model_dump() if hasattr(recent_score, 'model_dump') else recent_score.__dict__)

    latest_feedback = (
        db_session.query(UserMapFeedBack)
        .filter(UserMapFeedBack.usermap_id == user_map.id)
        .order_by(UserMapFeedBack.created_at.desc())
        .first()
    )

    if not latest_feedback or not latest_feedback.data:
        raise HTTPException(status_code=404, detail="User map feedback not found")

    feedback_data = UserMapFeedBackData(**latest_feedback.data)

    return HomeResponseDTO(
        userMapdata=user_map_data,
        recentScore=recent_score,
        usermapFeedbackData=feedback_data,
    )