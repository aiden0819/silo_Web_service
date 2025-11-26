from datetime import datetime
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from src.db.db import Database
from src.db.schemas.user_map_feedback import UserMapFeedBack
from src.db.service.user_map_feedback import (
    create_user_map_feedback as create_user_map_feedback_service,
    delete_user_map_feedback as delete_user_map_feedback_service,
    get_all_user_map_feedbacks as get_all_user_map_feedbacks_service,
    get_user_map_feedback as get_user_map_feedback_service,
    get_user_map_feedbacks_by_user_id as get_user_map_feedbacks_by_user_id_service,
    update_user_map_feedback as update_user_map_feedback_service,
)

router = APIRouter(prefix="/user-map-feedbacks", tags=["user_map_feedbacks"])
db = Database()


def get_db():
    with db.session() as session:
        yield session


class UserMapFeedbackCreateRequest(BaseModel):
    usermap_id: int = Field(..., description="UserMap ID")
    progress_log_id: Optional[int] = Field(None, description="관련 ProgressLog ID (선택)")
    data: Optional[Dict[str, Any]] = Field(None, description="피드백 데이터 JSON")


class UserMapFeedbackUpdateRequest(BaseModel):
    progress_log_id: Optional[int] = Field(None, description="관련 ProgressLog ID (선택)")
    data: Optional[Dict[str, Any]] = Field(None, description="피드백 데이터 JSON")


class UserMapFeedbackResponse(BaseModel):
    id: int
    usermap_id: int
    progress_log_id: Optional[int]
    data: Optional[Dict[str, Any]]
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_model(cls, feedback: UserMapFeedBack) -> "UserMapFeedbackResponse":
        return cls(
            id=feedback.id,
            usermap_id=feedback.usermap_id,
            progress_log_id=feedback.progress_log_id,
            data=feedback.data,
            created_at=feedback.created_at,
            updated_at=feedback.updated_at,
        )


@router.post(
    "/",
    response_model=UserMapFeedbackResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_user_map_feedback(
    request: UserMapFeedbackCreateRequest,
    db_session: Session = Depends(get_db),
):
    feedback_model = UserMapFeedBack(
        usermap_id=request.usermap_id,
        progress_log_id=request.progress_log_id,
        data=request.data,
    )
    created_feedback = create_user_map_feedback_service(db_session, feedback_model)
    return UserMapFeedbackResponse.from_model(created_feedback)


@router.get("/{feedback_id}", response_model=UserMapFeedbackResponse)
def get_user_map_feedback(feedback_id: int, db_session: Session = Depends(get_db)):
    feedback = get_user_map_feedback_service(db_session, feedback_id)
    if not feedback:
        raise HTTPException(status_code=404, detail="User map feedback not found")
    return UserMapFeedbackResponse.from_model(feedback)


@router.get("/", response_model=List[UserMapFeedbackResponse])
def list_user_map_feedbacks(
    user_id: int = Query(..., description="조회할 사용자 ID"),
    db_session: Session = Depends(get_db),
):
    feedbacks = get_user_map_feedbacks_by_user_id_service(db_session, user_id)
    return [UserMapFeedbackResponse.from_model(feedback) for feedback in feedbacks]


@router.put("/{feedback_id}", response_model=UserMapFeedbackResponse)
def update_user_map_feedback(
    feedback_id: int,
    request: UserMapFeedbackUpdateRequest,
    db_session: Session = Depends(get_db),
):
    update_payload = request.model_dump(exclude_unset=True)
    if not update_payload:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    updated_feedback = update_user_map_feedback_service(
        db_session, feedback_id, update_payload
    )
    if not updated_feedback:
        raise HTTPException(status_code=404, detail="User map feedback not found")
    return UserMapFeedbackResponse.from_model(updated_feedback)


@router.delete("/{feedback_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user_map_feedback(feedback_id: int, db_session: Session = Depends(get_db)):
    deleted = delete_user_map_feedback_service(db_session, feedback_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="User map feedback not found")
    return None

