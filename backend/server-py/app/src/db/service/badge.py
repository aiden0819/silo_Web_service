from sqlalchemy.orm import Session
from ..schemas.badge import Badge
from typing import Optional, List

def create_badge(session: Session, badge_obj: Badge) -> Badge:
    session.add(badge_obj)
    session.commit()
    session.refresh(badge_obj)
    return badge_obj

def get_badge(session: Session, badge_id: int) -> Optional[Badge]:
    return session.query(Badge).filter(Badge.id == badge_id).first()

def get_all_badges(session: Session) -> List[Badge]:
    return session.query(Badge).all()

def get_badge_by_user_id(session: Session, user_id: int) -> Optional[Badge]:
    return session.query(Badge).filter(Badge.user_id == user_id).first()

def get_badges_by_user_id(session: Session, user_id: int) -> List[Badge]:
    return session.query(Badge).filter(Badge.user_id == user_id).all()

def update_badge(session: Session, badge_id: int, update_data: dict) -> Optional[Badge]:
    badge = get_badge(session, badge_id)
    if not badge:
        return None
    for key, value in update_data.items():
        setattr(badge, key, value)
    session.commit()
    session.refresh(badge)
    return badge

def delete_badge(session: Session, badge_id: int) -> bool:
    badge = get_badge(session, badge_id)
    if not badge:
        return False
    session.delete(badge)
    session.commit()
    return True
