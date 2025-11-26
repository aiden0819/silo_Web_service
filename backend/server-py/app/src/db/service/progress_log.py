from sqlalchemy.orm import Session
from ..schemas.progress_log import ProgressLog
from typing import Optional, List

def create_progress_log(session: Session, progress_log_obj: ProgressLog) -> ProgressLog:
    session.add(progress_log_obj)
    session.commit()
    session.refresh(progress_log_obj)
    return progress_log_obj

def get_progress_log(session: Session, progress_log_id: int) -> Optional[ProgressLog]:
    return session.query(ProgressLog).filter(ProgressLog.id == progress_log_id).first()

def get_all_progress_logs(session: Session) -> List[ProgressLog]:
    return session.query(ProgressLog).all()

def get_progress_logs_by_user_id(session: Session, user_id: int) -> List[ProgressLog]:
    return session.query(ProgressLog).filter(ProgressLog.user_id == user_id).all()

def update_progress_log(session: Session, progress_log_id: int, update_data: dict) -> Optional[ProgressLog]:
    progress_log = get_progress_log(session, progress_log_id)
    if not progress_log:
        return None
    for key, value in update_data.items():
        setattr(progress_log, key, value)
    session.commit()
    session.refresh(progress_log)
    return progress_log

def delete_progress_log(session: Session, progress_log_id: int) -> bool:
    progress_log = get_progress_log(session, progress_log_id)
    if not progress_log:
        return False
    session.delete(progress_log)
    session.commit()
    return True
