from sqlalchemy.orm import Session
from ..schemas.user import User
from typing import Optional, List

class UserService:
    def __init__(self, session: Session):
        self.session = session

    def create_user(self, user_obj: User) -> User:
        self.session.add(user_obj)
        self.session.commit()
        self.session.refresh(user_obj)
        return user_obj

    def get_user(self, user_id: int) -> Optional[User]:
        return self.session.query(User).filter(User.id == user_id).first()

    def get_user_by_userid(self, user_id_str: str) -> Optional[User]:
        return self.session.query(User).filter(User.user_id == user_id_str).first()

    def get_all_users(self) -> List[User]:
        return self.session.query(User).all()

    def update_user(self, user_id: int, update_data: dict) -> Optional[User]:
        user = self.get_user(user_id)
        if not user:
            return None
        for key, value in update_data.items():
            setattr(user, key, value)
        self.session.commit()
        self.session.refresh(user)
        return user

    def delete_user(self, user_id: int) -> bool:
        user = self.get_user(user_id)
        if not user:
            return False
        self.session.delete(user)
        self.session.commit()
        return True
