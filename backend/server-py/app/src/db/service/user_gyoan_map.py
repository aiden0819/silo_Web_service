from sqlalchemy.orm import Session
from ..schemas.user_gyoan_map import UserGyoanMap
from typing import Optional, List

def create_user_gyoan_map(session: Session, user_gyoan_map_obj: UserGyoanMap) -> UserGyoanMap:
    session.add(user_gyoan_map_obj)
    session.commit()
    session.refresh(user_gyoan_map_obj)
    return user_gyoan_map_obj

def get_user_gyoan_map(session: Session, user_gyoan_map_id: int) -> Optional[UserGyoanMap]:
    return session.query(UserGyoanMap).filter(UserGyoanMap.id == user_gyoan_map_id).first()

def get_all_user_gyoan_maps(session: Session) -> List[UserGyoanMap]:
    return session.query(UserGyoanMap).all()

def get_user_gyoan_maps_by_user_id(session: Session, user_id: int) -> List[UserGyoanMap]:
    return session.query(UserGyoanMap).filter(UserGyoanMap.user_id == user_id).all()

def update_user_gyoan_map(session: Session, user_gyoan_map_id: int, update_data: dict) -> Optional[UserGyoanMap]:
    user_gyoan_map = get_user_gyoan_map(session, user_gyoan_map_id)
    if not user_gyoan_map:
        return None
    for key, value in update_data.items():
        setattr(user_gyoan_map, key, value)
    session.commit()
    session.refresh(user_gyoan_map)
    return user_gyoan_map

def delete_user_gyoan_map(session: Session, user_gyoan_map_id: int) -> bool:
    user_gyoan_map = get_user_gyoan_map(session, user_gyoan_map_id)
    if not user_gyoan_map:
        return False
    session.delete(user_gyoan_map)
    session.commit()
    return True
