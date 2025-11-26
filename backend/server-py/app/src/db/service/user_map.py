from sqlalchemy.orm import Session
from ..schemas.user_map import UserMap
from typing import Optional, List

class UserMapService:
    def __init__(self, session: Session):
        self.session = session

    def create_user_map(self, user_map_obj: UserMap) -> UserMap:
        self.session.add(user_map_obj)
        self.session.commit()
        self.session.refresh(user_map_obj)
        return user_map_obj

    def get_user_map(self, user_map_id: int) -> Optional[UserMap]:
        return self.session.query(UserMap).filter(UserMap.id == user_map_id).first()
    
    def get_user_map_by_user_id(self, user_id: int) -> Optional[UserMap]:
        # user1_id 또는 user2_id 중 하나라도 user_id와 일치하는 UserMap을 찾음
        return self.session.query(UserMap).filter(
            (UserMap.user1_id == user_id) | (UserMap.user2_id == user_id)
        ).first()

    def get_all_user_maps(self) -> List[UserMap]:
        return self.session.query(UserMap).all()
    
    def get_user_maps_by_user_id(self, user_id: int) -> List[UserMap]:
        """user1_id 또는 user2_id 중 하나라도 user_id와 일치하는 모든 UserMap을 반환"""
        return self.session.query(UserMap).filter(
            (UserMap.user1_id == user_id) | (UserMap.user2_id == user_id)
        ).all()

    def update_user_map(self, user_map_id: int, update_data: dict) -> Optional[UserMap]:
        user_map = self.get_user_map(user_map_id)
        if not user_map:
            return None
        for key, value in update_data.items():
            setattr(user_map, key, value)
        self.session.commit()
        self.session.refresh(user_map)
        return user_map

    def delete_user_map(self, user_map_id: int) -> bool:
        user_map = self.get_user_map(user_map_id)
        if not user_map:
            return False
        self.session.delete(user_map)
        self.session.commit()
        return True
