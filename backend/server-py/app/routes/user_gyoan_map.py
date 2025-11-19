from datetime import datetime
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from src.db.db import Database
from src.db.schemas.user_gyoan_map import UserGyoanMap
from src.db.service.user_gyoan_map import (
    create_user_gyoan_map as create_user_gyoan_map_service,
    delete_user_gyoan_map as delete_user_gyoan_map_service,
    get_all_user_gyoan_maps as get_all_user_gyoan_maps_service,
    get_user_gyoan_map as get_user_gyoan_map_service,
    get_user_gyoan_maps_by_user_id as get_user_gyoan_maps_by_user_id_service,
    update_user_gyoan_map as update_user_gyoan_map_service,
)

router = APIRouter(prefix="/user-gyoan-maps", tags=["user_gyoan_maps"])
db = Database()


def get_db():
    with db.session() as session:
        yield session


class UserGyoanMapCreateRequest(BaseModel):
    user_id: int = Field(..., description="사용자 ID")
    gyoan_id: int = Field(..., description="교안 ID")
    data: Optional[Dict[str, Any]] = Field(None, description="매핑 관련 JSON 데이터")


class UserGyoanMapUpdateRequest(BaseModel):
    user_id: Optional[int] = Field(None, description="사용자 ID")
    gyoan_id: Optional[int] = Field(None, description="교안 ID")
    data: Optional[Dict[str, Any]] = Field(None, description="매핑 관련 JSON 데이터")


class UserGyoanMapResponse(BaseModel):
    id: int
    user_id: int
    gyoan_id: int
    data: Optional[Dict[str, Any]]
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_model(cls, user_gyoan_map: UserGyoanMap) -> "UserGyoanMapResponse":
        return cls(
            id=user_gyoan_map.id,
            user_id=user_gyoan_map.user_id,
            gyoan_id=user_gyoan_map.gyoan_id,
            data=user_gyoan_map.data,
            created_at=user_gyoan_map.created_at,
            updated_at=user_gyoan_map.updated_at,
        )


@router.post(
    "/",
    response_model=UserGyoanMapResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_user_gyoan_map(
    request: UserGyoanMapCreateRequest,
    db_session: Session = Depends(get_db),
):
    user_gyoan_map_model = UserGyoanMap(
        user_id=request.user_id,
        gyoan_id=request.gyoan_id,
        data=request.data,
    )
    created = create_user_gyoan_map_service(db_session, user_gyoan_map_model)
    return UserGyoanMapResponse.from_model(created)


@router.get("/{user_gyoan_map_id}", response_model=UserGyoanMapResponse)
def get_user_gyoan_map(
    user_gyoan_map_id: int,
    db_session: Session = Depends(get_db),
):
    user_gyoan_map = get_user_gyoan_map_service(db_session, user_gyoan_map_id)
    if not user_gyoan_map:
        raise HTTPException(status_code=404, detail="User gyoan map not found")
    return UserGyoanMapResponse.from_model(user_gyoan_map)


@router.get("/", response_model=List[UserGyoanMapResponse])
def list_user_gyoan_maps(
    user_id: int = Query(..., description="조회할 사용자 ID"),
    db_session: Session = Depends(get_db),
):
    user_gyoan_maps = get_user_gyoan_maps_by_user_id_service(db_session, user_id)
    return [UserGyoanMapResponse.from_model(item) for item in user_gyoan_maps]


@router.put("/{user_gyoan_map_id}", response_model=UserGyoanMapResponse)
def update_user_gyoan_map(
    user_gyoan_map_id: int,
    request: UserGyoanMapUpdateRequest,
    db_session: Session = Depends(get_db),
):
    update_payload = request.model_dump(exclude_unset=True)
    if not update_payload:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    updated = update_user_gyoan_map_service(
        db_session, user_gyoan_map_id, update_payload
    )
    if not updated:
        raise HTTPException(status_code=404, detail="User gyoan map not found")
    return UserGyoanMapResponse.from_model(updated)


@router.delete("/{user_gyoan_map_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user_gyoan_map(
    user_gyoan_map_id: int,
    db_session: Session = Depends(get_db),
):
    deleted = delete_user_gyoan_map_service(db_session, user_gyoan_map_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="User gyoan map not found")
    return None

