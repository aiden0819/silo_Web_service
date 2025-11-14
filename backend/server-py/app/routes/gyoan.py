from datetime import datetime
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from src.db.db import Database
from src.db.schemas.gyoan import (
    EVALUATION_TYPE_ENUM,
    GYOAN_TYPE_ENUM,
    LEVEL_ENUM,
    Gyoan,
)
from src.db.service.gyoan import (
    create_gyoan as create_gyoan_service,
    delete_gyoan as delete_gyoan_service,
    get_all_gyoans as get_all_gyoans_service,
    get_gyoan as get_gyoan_service,
    update_gyoan as update_gyoan_service,
)

router = APIRouter(prefix="/gyoans", tags=["gyoans"])
db = Database()


def get_db():
    with db.session() as session:
        yield session


class GyoanCreateRequest(BaseModel):
    title: str = Field(..., description="교안 제목")
    is_user_created: bool = Field(..., description="사용자 생성 여부")
    type: str = Field(..., description="교안 유형")
    level: str = Field(..., description="교안 레벨")
    evaluation_type: str = Field(..., description="평가 유형")
    data: Optional[Dict[str, Any]] = Field(None, description="교안 데이터 JSON")
    words: Optional[Dict[str, Any]] = Field(None, description="교안 단어 데이터 JSON")


class GyoanUpdateRequest(BaseModel):
    title: Optional[str] = Field(None, description="교안 제목")
    is_user_created: Optional[bool] = Field(None, description="사용자 생성 여부")
    type: Optional[str] = Field(None, description="교안 유형")
    level: Optional[str] = Field(None, description="교안 레벨")
    evaluation_type: Optional[str] = Field(None, description="평가 유형")
    data: Optional[Dict[str, Any]] = Field(None, description="교안 데이터 JSON")
    words: Optional[Dict[str, Any]] = Field(None, description="교안 단어 데이터 JSON")


class GyoanResponse(BaseModel):
    id: int
    title: str
    is_user_created: bool
    type: str
    level: str
    evaluation_type: str
    data: Optional[Dict[str, Any]]
    words: Optional[Dict[str, Any]]
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_model(cls, gyoan: Gyoan) -> "GyoanResponse":
        return cls(
            id=gyoan.id,
            title=gyoan.title,
            is_user_created=gyoan.is_user_created,
            type=gyoan.type,
            level=gyoan.level,
            evaluation_type=gyoan.evaluation_type,
            data=gyoan.data,
            words=gyoan.words,
            created_at=gyoan.created_at,
            updated_at=gyoan.updated_at,
        )


def _validate_enum_values(
    type_value: Optional[str] = None,
    level_value: Optional[str] = None,
    evaluation_type_value: Optional[str] = None,
) -> None:
    if type_value is not None and type_value not in GYOAN_TYPE_ENUM:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid gyoan type: {type_value}. Allowed values: {GYOAN_TYPE_ENUM}",
        )
    if level_value is not None and level_value not in LEVEL_ENUM:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid gyoan level: {level_value}. Allowed values: {LEVEL_ENUM}",
        )
    if evaluation_type_value is not None and evaluation_type_value not in EVALUATION_TYPE_ENUM:
        raise HTTPException(
            status_code=400,
            detail=(
                "Invalid evaluation type: "
                f"{evaluation_type_value}. Allowed values: {EVALUATION_TYPE_ENUM}"
            ),
        )


@router.post("/", response_model=GyoanResponse, status_code=status.HTTP_201_CREATED)
def create_gyoan(request: GyoanCreateRequest, db_session: Session = Depends(get_db)):
    _validate_enum_values(request.type, request.level, request.evaluation_type)
    gyoan_model = Gyoan(
        title=request.title,
        is_user_created=request.is_user_created,
        type=request.type,
        level=request.level,
        evaluation_type=request.evaluation_type,
        data=request.data,
        words=request.words,
    )
    created = create_gyoan_service(db_session, gyoan_model)
    return GyoanResponse.from_model(created)


@router.get("/{gyoan_id}", response_model=GyoanResponse)
def get_gyoan(gyoan_id: int, db_session: Session = Depends(get_db)):
    gyoan = get_gyoan_service(db_session, gyoan_id)
    if not gyoan:
        raise HTTPException(status_code=404, detail="Gyoan not found")
    return GyoanResponse.from_model(gyoan)


@router.get("/", response_model=List[GyoanResponse])
def list_gyoans(db_session: Session = Depends(get_db)):
    gyoans = get_all_gyoans_service(db_session)
    return [GyoanResponse.from_model(gyoan) for gyoan in gyoans]


@router.put("/{gyoan_id}", response_model=GyoanResponse)
def update_gyoan(
    gyoan_id: int,
    request: GyoanUpdateRequest,
    db_session: Session = Depends(get_db),
):
    update_payload = request.model_dump(exclude_unset=True)
    if not update_payload:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    _validate_enum_values(
        type_value=update_payload.get("type"),
        level_value=update_payload.get("level"),
        evaluation_type_value=update_payload.get("evaluation_type"),
    )

    updated = update_gyoan_service(db_session, gyoan_id, update_payload)
    if not updated:
        raise HTTPException(status_code=404, detail="Gyoan not found")
    return GyoanResponse.from_model(updated)


@router.delete("/{gyoan_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_gyoan(gyoan_id: int, db_session: Session = Depends(get_db)):
    deleted = delete_gyoan_service(db_session, gyoan_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Gyoan not found")
    return None

