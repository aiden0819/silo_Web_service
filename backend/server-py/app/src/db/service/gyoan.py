from sqlalchemy.orm import Session
from ..schemas.gyoan import Gyoan
from typing import Optional, List

def create_gyoan(session: Session, gyoan_obj: Gyoan) -> Gyoan:
    session.add(gyoan_obj)
    session.commit()
    session.refresh(gyoan_obj)
    return gyoan_obj

def get_gyoan(session: Session, gyoan_id: int) -> Optional[Gyoan]:
    return session.query(Gyoan).filter(Gyoan.id == gyoan_id).first()

def get_all_gyoans(session: Session) -> List[Gyoan]:
    return session.query(Gyoan).all()

def update_gyoan(session: Session, gyoan_id: int, update_data: dict) -> Optional[Gyoan]:
    gyoan = get_gyoan(session, gyoan_id)
    if not gyoan:
        return None
    for key, value in update_data.items():
        setattr(gyoan, key, value)
    session.commit()
    session.refresh(gyoan)
    return gyoan

def delete_gyoan(session: Session, gyoan_id: int) -> bool:
    gyoan = get_gyoan(session, gyoan_id)
    if not gyoan:
        return False
    session.delete(gyoan)
    session.commit()
    return True
