from sqlalchemy.orm import Session
from ..schemas.user_map_feedback import UserMapFeedBack
from ..schemas.user_map import UserMap
from typing import Optional, List

def create_user_map_feedback(session: Session, feedback_obj: UserMapFeedBack) -> UserMapFeedBack:
    session.add(feedback_obj)
    session.commit()
    session.refresh(feedback_obj)
    return feedback_obj

def get_user_map_feedback(session: Session, feedback_id: int) -> Optional[UserMapFeedBack]:
    return session.query(UserMapFeedBack).filter(UserMapFeedBack.id == feedback_id).first()

def get_all_user_map_feedbacks(session: Session) -> List[UserMapFeedBack]:
    return session.query(UserMapFeedBack).all()

def get_user_map_feedbacks_by_user_id(session: Session, user_id: int) -> List[UserMapFeedBack]:
    """user_id를 통해 UserMap을 찾고, 해당 UserMap에 연결된 모든 feedback을 최신순으로 반환"""
    user_maps = session.query(UserMap).filter(
        (UserMap.user1_id == user_id) | (UserMap.user2_id == user_id)
    ).all()
    user_map_ids = [um.id for um in user_maps]
    if not user_map_ids:
        return []
    return session.query(UserMapFeedBack).filter(
        UserMapFeedBack.usermap_id.in_(user_map_ids)
    ).order_by(UserMapFeedBack.created_at.desc()).all()

def update_user_map_feedback(session: Session, feedback_id: int, update_data: dict) -> Optional[UserMapFeedBack]:
    feedback = get_user_map_feedback(session, feedback_id)
    if not feedback:
        return None
    for key, value in update_data.items():
        setattr(feedback, key, value)
    session.commit()
    session.refresh(feedback)
    return feedback

def delete_user_map_feedback(session: Session, feedback_id: int) -> bool:
    feedback = get_user_map_feedback(session, feedback_id)
    if not feedback:
        return False
    session.delete(feedback)
    session.commit()
    return True
