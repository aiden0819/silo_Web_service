from datetime import datetime
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from src.db.db import Database
from src.db.schemas.badge import Badge
from src.db.service.badge import (
    create_badge as create_badge_service,
    delete_badge as delete_badge_service,
    get_all_badges as get_all_badges_service,
    get_badge as get_badge_service,
    get_badges_by_user_id as get_badges_by_user_id_service,
    update_badge as update_badge_service,
)

router = APIRouter(prefix="/badges", tags=["badges"])
db = Database()


def get_db():
    with db.session() as session:
        yield session


class BadgeCreateRequest(BaseModel):
    user_id: int = Field(..., description="사용자 ID")
    badge: Optional[List[str]] = Field(None, description="배지 목록")


class BadgeUpdateRequest(BaseModel):
    user_id: Optional[int] = Field(None, description="사용자 ID")
    badge: Optional[List[str]] = Field(None, description="배지 목록")


class BadgeResponse(BaseModel):
    id: int
    user_id: int
    badge: Optional[List[str]]
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_model(cls, badge: Badge) -> "BadgeResponse":
        return cls(
            id=badge.id,
            user_id=badge.user_id,
            badge=badge.badge,
            created_at=badge.created_at,
            updated_at=badge.updated_at,
        )


@router.post("/", response_model=BadgeResponse, status_code=status.HTTP_201_CREATED)
def create_badge(request: BadgeCreateRequest, db_session: Session = Depends(get_db)):
    badge_model = Badge(
        user_id=request.user_id,
        badge=request.badge,
    )
    created_badge = create_badge_service(db_session, badge_model)
    return BadgeResponse.from_model(created_badge)


@router.get("/{badge_id}", response_model=BadgeResponse)
def get_badge(badge_id: int, db_session: Session = Depends(get_db)):
    badge = get_badge_service(db_session, badge_id)
    if not badge:
        raise HTTPException(status_code=404, detail="Badge not found")
    return BadgeResponse.from_model(badge)


@router.get("/", response_model=List[BadgeResponse])
def list_badges(
    user_id: int = Query(..., description="조회할 사용자 ID"),
    db_session: Session = Depends(get_db),
):
    badges = get_badges_by_user_id_service(db_session, user_id)
    return [BadgeResponse.from_model(badge) for badge in badges]


@router.put("/{badge_id}", response_model=BadgeResponse)
def update_badge(
    badge_id: int,
    request: BadgeUpdateRequest,
    db_session: Session = Depends(get_db),
):
    update_payload = request.model_dump(exclude_unset=True)
    if not update_payload:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    updated_badge = update_badge_service(db_session, badge_id, update_payload)
    if not updated_badge:
        raise HTTPException(status_code=404, detail="Badge not found")
    return BadgeResponse.from_model(updated_badge)


@router.delete("/{badge_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_badge(badge_id: int, db_session: Session = Depends(get_db)):
    deleted = delete_badge_service(db_session, badge_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Badge not found")
    return None

