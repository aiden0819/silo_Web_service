import bcrypt
import logging
from sqlalchemy.orm import Session
from datetime import datetime, timezone

from src.db.service.user import UserService
from src.db.service.user_map import UserMapService
from src.db.schemas.user import User, UserData, USER_TYPE_ENUM
from src.db.schemas.user_map import UserMap, USER_RELATION_ENUM, UserMapData, Store, Diagnosis
from src.db.schemas.progress_log import ProgressLog, ProgressLogData, EvaluationScores as ProgressLogEvaluationScores, PROGRESS_LOG_TYPE_ENUM
from src.db.schemas.user_map_feedback import UserMapFeedBack, UserMapFeedBackData, EvaluationScores as FeedbackEvaluationScores
from src.db.schemas.badge import Badge
from src.db.schemas.gyoan import Gyoan, GYOAN_TYPE_ENUM, LEVEL_ENUM, EVALUATION_TYPE_ENUM
from src.db.schemas.user_gyoan_map import UserGyoanMap

logger = logging.getLogger(__name__)


def setup_dummy_data(db_session: Session):
    """더미 데이터 생성 함수"""
    logger.info("Setting up dummy data...")

    user_service = UserService(db_session)
    user_map_service = UserMapService(db_session)

    # 1. 더미 사용자 생성 (patient, caregiver, therapist)
    users = {}
    user_types = [
        ("testuser1", "테스트환자", USER_TYPE_ENUM[0]),  # patient
        ("testcaregiver1", "테스트보호자", USER_TYPE_ENUM[1]),  # caregiver
        ("testtherapist1", "테스트치료사", USER_TYPE_ENUM[2]),  # therapist
    ]
    
    for user_id_str, user_name, user_type in user_types:
        existing_user = user_service.get_user_by_userid(user_id_str)
        if not existing_user:
            hashed_password = bcrypt.hashpw("testpassword".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
            dummy_user_data = UserData(
                user_name=user_name,
                phone="010-1234-5678",
                birth=19800101,
                gender="male"
            )
            new_user = User(
                user_id=user_id_str,
                password=hashed_password,
                type=user_type,
                data=dummy_user_data.model_dump()
            )
            user_service.create_user(new_user)
            logger.info(f"Created dummy user: {new_user.user_id} with ID: {new_user.id}")
            users[user_type] = new_user.id
        else:
            logger.info(f"Dummy user {user_id_str} already exists with ID: {existing_user.id}.")
            users[user_type] = existing_user.id

    patient_id = users[USER_TYPE_ENUM[0]]
    caregiver_id = users[USER_TYPE_ENUM[1]]
    therapist_id = users[USER_TYPE_ENUM[2]]

    # 2. 더미 UserMap 생성
    existing_user_map = user_map_service.get_user_map_by_user_id(patient_id)
    user_map_id = None
    if not existing_user_map:
        # UserMapData 생성
        user_map_data = UserMapData(
            users={},
            store=Store(point=100, gems=5),
            badge=["badge1", "badge2"],
            diagnosis=Diagnosis(
                stroke=True,
                disease_name="실어증",
                occurrence="2023-01-01",
                objective=3,
                score=45,
                gyoan_level=2,
                intensity="차근차근"
            ),
            upload_weeks={}
        )
        
        new_user_map = UserMap(
            user1_id=patient_id,
            user2_id=caregiver_id,
            relation=USER_RELATION_ENUM[0],  # caregiver
            is_uploaded=False,
            data=user_map_data.model_dump()
        )
        user_map_service.create_user_map(new_user_map)
        user_map_id = new_user_map.id
        logger.info(f"Created dummy user map for user {patient_id}")
    else:
        logger.info(f"Dummy user map for user {patient_id} already exists.")
        user_map_id = existing_user_map.id

    # 3. 더미 Badge 생성
    existing_badge = db_session.query(Badge).filter(Badge.user_id == patient_id).first()
    if not existing_badge:
        new_badge = Badge(
            user_id=patient_id,
            badge=["첫걸음", "열심히하기", "완벽주의자"]
        )
        db_session.add(new_badge)
        db_session.commit()
        logger.info(f"Created dummy badge for user {patient_id}")
    else:
        logger.info(f"Dummy badge for user {patient_id} already exists.")

    # 4. 더미 Gyoan 생성
    existing_gyoan = db_session.query(Gyoan).first()
    gyoan_id = None
    if not existing_gyoan:
        gyoan_data = {
            "desc": [
                {
                    "word": "사과",
                    "sound": {"path": "/sounds/apple.wav", "start": 0, "end": 1000}
                }
            ]
        }
        gyoan_words = {
            "base_path": {
                "img": "/images/",
                "sound": "/sounds/"
            },
            "words": [
                {
                    "word": "사과",
                    "image": "apple.png",
                    "sound": {"path": "apple.wav", "start": 0, "end": 1000},
                    "data": {
                        "word": "사과",
                        "option": ["사과", "바나나", "오렌지", "포도"],
                        "a_idx": 0
                    }
                }
            ]
        }
        
        new_gyoan = Gyoan(
            title="기본 교안 1",
            is_user_created=False,
            type=GYOAN_TYPE_ENUM[1],  # 그림보고이름
            level=LEVEL_ENUM[0],  # 1
            evaluation_type=EVALUATION_TYPE_ENUM[0],  # 따라말하기
            data=gyoan_data,
            words=gyoan_words
        )
        db_session.add(new_gyoan)
        db_session.commit()
        db_session.refresh(new_gyoan)
        gyoan_id = new_gyoan.id
        logger.info(f"Created dummy gyoan with ID: {gyoan_id}")
    else:
        logger.info(f"Dummy gyoan already exists with ID: {existing_gyoan.id}.")
        gyoan_id = existing_gyoan.id

    # 5. 더미 UserGyoanMap 생성
    if gyoan_id:
        existing_user_gyoan_map = db_session.query(UserGyoanMap).filter(
            UserGyoanMap.user_id == patient_id,
            UserGyoanMap.gyoan_id == gyoan_id
        ).first()
        
        if not existing_user_gyoan_map:
            new_user_gyoan_map = UserGyoanMap(
                user_id=patient_id,
                gyoan_id=gyoan_id,
                data={"score": 85.5, "completed": True, "last_attempt": str(datetime.now(timezone.utc))}
            )
            db_session.add(new_user_gyoan_map)
            db_session.commit()
            logger.info(f"Created dummy user_gyoan_map for user {patient_id} and gyoan {gyoan_id}")
        else:
            logger.info(f"Dummy user_gyoan_map for user {patient_id} and gyoan {gyoan_id} already exists.")

    # 6. 더미 ProgressLog 생성
    existing_progress_log = db_session.query(ProgressLog).filter(
        ProgressLog.user_id == patient_id
    ).first()
    
    progress_log_id = None
    if not existing_progress_log:
        # 진단 로그 생성
        evaluation_scores = ProgressLogEvaluationScores(
            overall=75.5,
            ddaram=80.0,
            ssro=70.0,
            aladg=75.0,
            ermdg=77.0,
            active_score=5
        )
        
        progress_log_data = ProgressLogData({
            "user_id": patient_id,
            "is_diagnosis": True,
            "evaluation": evaluation_scores.model_dump()
        })
        
        new_progress_log = ProgressLog(
            user_id=patient_id,
            started_at=datetime.now(timezone.utc),
            type=PROGRESS_LOG_TYPE_ENUM[0],  # roadmap
            data=progress_log_data.evaluation.model_dump() if progress_log_data.evaluation else None
        )
        # ProgressLogData를 dict로 변환
        log_data_dict = {
            "user_id": progress_log_data.user_id,
            "is_diagnosis": progress_log_data.is_diagnosis,
            "evaluation": progress_log_data.evaluation.model_dump() if progress_log_data.evaluation else None
        }
        new_progress_log.data = log_data_dict
        
        db_session.add(new_progress_log)
        db_session.commit()
        db_session.refresh(new_progress_log)
        progress_log_id = new_progress_log.id
        logger.info(f"Created dummy progress_log with ID: {progress_log_id}")
    else:
        logger.info(f"Dummy progress_log for user {patient_id} already exists with ID: {existing_progress_log.id}.")
        progress_log_id = existing_progress_log.id

    # 7. 더미 UserMapFeedBack 생성
    if user_map_id:
        existing_feedback = db_session.query(UserMapFeedBack).filter(
            UserMapFeedBack.usermap_id == user_map_id
        ).first()
        
        if not existing_feedback:
            evaluation_scores_feedback = FeedbackEvaluationScores(
                overall=75.5,
                ddaram=80.0,
                ssro=70.0,
                aladg=75.0,
                ermdg=77.0,
                active_score=5.0
            )
            
            feedback_data = UserMapFeedBackData(
                user_id=patient_id,
                is_diagnosis=True,
                time_stamp=datetime.now(timezone.utc).isoformat(),
                ai_feedback="환자님의 전반적인 언어 능력이 양호한 편입니다. 꾸준한 연습을 통해 더욱 개선될 수 있습니다.",
                scores=evaluation_scores_feedback.model_dump(),
                diagnosis={
                    "stroke": True,
                    "disease_name": "실어증",
                    "occurrence": "2023-01-01",
                    "objective": 3,
                    "score": 45,
                    "gyoan_level": 2,
                    "intensity": "차근차근"
                }
            )
            
            new_feedback = UserMapFeedBack(
                usermap_id=user_map_id,
                progress_log_id=progress_log_id,
                data=feedback_data.model_dump()
            )
            db_session.add(new_feedback)
            db_session.commit()
            logger.info(f"Created dummy user_map_feedback for usermap {user_map_id}")
        else:
            logger.info(f"Dummy user_map_feedback for usermap {user_map_id} already exists.")
    
    logger.info("Dummy data setup completed!")

