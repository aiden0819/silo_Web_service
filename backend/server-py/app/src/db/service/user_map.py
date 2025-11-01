from sqlalchemy.orm import Session
from ..schemas.user_map import UserMap
from typing import Optional, List

def create_user_map(session: Session, user_map_obj: UserMap) -> UserMap:
    session.add(user_map_obj)
    session.commit()
    session.refresh(user_map_obj)
    return user_map_obj

def get_user_map(session: Session, user_map_id: int) -> Optional[UserMap]:
    return session.query(UserMap).filter(UserMap.id == user_map_id).first()

def get_all_user_maps(session: Session) -> List[UserMap]:
    return session.query(UserMap).all()

def update_user_map(session: Session, user_map_id: int, update_data: dict) -> Optional[UserMap]:
    user_map = get_user_map(session, user_map_id)
    if not user_map:
        return None
    for key, value in update_data.items():
        setattr(user_map, key, value)
    session.commit()
    session.refresh(user_map)
    return user_map

def delete_user_map(session: Session, user_map_id: int) -> bool:
    user_map = get_user_map(session, user_map_id)
    if not user_map:
        return False
    session.delete(user_map)
    session.commit()
    return True
