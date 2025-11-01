from sqlalchemy.orm import Session
from ..schemas.user import User
from typing import Optional, List

# CREATE

def create_user(session: Session, user_obj: User) -> User:
    session.add(user_obj)
    session.commit()
    session.refresh(user_obj)
    return user_obj

# READ

def get_user(session: Session, user_id: int) -> Optional[User]:
    return session.query(User).filter(User.id == user_id).first()

def get_user_by_userid(session: Session, user_id_str: str) -> Optional[User]:
    return session.query(User).filter(User.user_id == user_id_str).first()

def get_all_users(session: Session) -> List[User]:
    return session.query(User).all()

# UPDATE

def update_user(session: Session, user_id: int, update_data: dict) -> Optional[User]:
    user = get_user(session, user_id)
    if not user:
        return None
    for key, value in update_data.items():
        setattr(user, key, value)
    session.commit()
    session.refresh(user)
    return user

# DELETE

def delete_user(session: Session, user_id: int) -> bool:
    user = get_user(session, user_id)
    if not user:
        return False
    session.delete(user)
    session.commit()
    return True
