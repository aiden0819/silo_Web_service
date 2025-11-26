from datetime import datetime
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from pydantic import BaseModel, Field
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from src.db.db import Database
from src.db.dto.progresslog import (
    CreateProgressLogRequestDTO,
    CreateProgressLogResponseDTO,
    ProgressLogDataDTO,
    ProgressLogType,
)
from src.db.schemas.progress_log import ProgressLog
from src.db.service.progress_log import (
    create_progress_log as create_progress_log_service,
    delete_progress_log as delete_progress_log_service,
    get_all_progress_logs as get_all_progress_logs_service,
    get_progress_log as get_progress_log_service,
    get_progress_logs_by_user_id as get_progress_logs_by_user_id_service,
    update_progress_log as update_progress_log_service,
)

router = APIRouter()
db = Database()


def get_db():
    with db.session() as session:
        yield session


class UpdateProgressLogRequestDTO(BaseModel):
    type: Optional[ProgressLogType] = Field(None, description="진행 로그 타입")
    started_at: Optional[datetime] = Field(None, description="진행 로그 시작 시각")
    data: Optional[ProgressLogDataDTO] = Field(None, description="진행 로그 데이터")

    def to_update_dict(self) -> dict:
        update_dict = self.model_dump(exclude_unset=True, exclude_none=True)
        if "data" in update_dict and isinstance(self.data, ProgressLogDataDTO):
            update_dict["data"] = self.data.model_dump()
        return update_dict


@router.post(
    "/progresslog",
    response_model=CreateProgressLogResponseDTO,
    status_code=status.HTTP_201_CREATED,
)
def create_progress_log(
    request: CreateProgressLogRequestDTO,
    db_session: Session = Depends(get_db),
):
    try:
        progress_log_model = ProgressLog(
            user_id=request.user_id,
            type=request.type,  # type: ignore[arg-type]
            started_at=request.started_at,
            data=request.data.model_dump(),
        )
        created_progress_log = create_progress_log_service(db_session, progress_log_model)
        return CreateProgressLogResponseDTO.from_model(created_progress_log)
    except SQLAlchemyError as exc:
        raise HTTPException(
            status_code=500, detail=f"Failed to create progress log: {exc}"
        ) from exc


@router.get(
    "/progresslog/{progress_log_id}",
    response_model=CreateProgressLogResponseDTO,
)
def get_progress_log(
    progress_log_id: int,
    db_session: Session = Depends(get_db),
):
    progress_log = get_progress_log_service(db_session, progress_log_id)
    if not progress_log:
        raise HTTPException(status_code=404, detail="Progress log not found")
    return CreateProgressLogResponseDTO.from_model(progress_log)


@router.get(
    "/progresslog",
    response_model=List[CreateProgressLogResponseDTO],
)
def get_progress_logs(
    user_id: int = Query(..., description="조회할 사용자 ID"),
    db_session: Session = Depends(get_db),
):
    progress_logs = get_progress_logs_by_user_id_service(db_session, user_id)
    return [CreateProgressLogResponseDTO.from_model(log) for log in progress_logs]


@router.put(
    "/progresslog/{progress_log_id}",
    response_model=CreateProgressLogResponseDTO,
)
def update_progress_log(
    progress_log_id: int,
    request: UpdateProgressLogRequestDTO,
    db_session: Session = Depends(get_db),
):
    update_payload = request.to_update_dict()
    if not update_payload:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    updated_progress_log = update_progress_log_service(
        db_session, progress_log_id, update_payload
    )
    if not updated_progress_log:
        raise HTTPException(status_code=404, detail="Progress log not found")
    return CreateProgressLogResponseDTO.from_model(updated_progress_log)

