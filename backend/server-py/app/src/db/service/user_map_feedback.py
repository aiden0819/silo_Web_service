from sqlalchemy.orm import Session
from ..schemas.user_map_feedback import UserMapFeedBack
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
