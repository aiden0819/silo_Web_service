from fastapi import FastAPI
from routes.badge import router as badge_router
from routes.generate_gyoan import router as generate_gyoan_router
from routes.gyoan import router as gyoan_router
from routes.home import router as home_router
from routes.progresslog import router as progresslog_router
from routes.report import router as report_router
from routes.user import router as user_router
from routes.user_gyoan_map import router as user_gyoan_map_router
from routes.user_map import router as user_map_router
from routes.user_map_feedback import router as user_map_feedback_router
from src.db.db import Database
from src.db.schemas.base import Base
from sqlalchemy import inspect, text
import logging

# 모든 스키마 모델을 import하여 SQLAlchemy가 인식하도록 함
# schemas/__init__.py에서 모든 모델이 import됨
from src.db import schemas
from src.db.service.user import UserService
from src.db.service.user_map import UserMapService
from src.db.schemas.user import User, UserData, USER_TYPE_ENUM
from src.db.schemas.user_map import UserMap, USER_RELATION_ENUM
import bcrypt
from sqlalchemy.orm import Session

logger = logging.getLogger(__name__)

# 데이터베이스 인스턴스 생성
db = Database()

app = FastAPI()

def check_database_connection(engine):
    """데이터베이스 연결 확인"""
    try:
        with engine.connect() as conn:
            # 간단한 쿼리로 연결 테스트
            # 인코딩은 db.py의 connect_args에서 이미 설정됨
            result = conn.execute(text("SELECT 1"))
            result.fetchone()
        return True
    except Exception as e:
        logger.error(f"Database connection check failed: {e}", exc_info=True)
        return False

def check_tables_exist(engine):
    """모든 스키마 테이블이 존재하는지 확인"""
    inspector = inspect(engine)
    existing_tables = inspector.get_table_names()
    required_tables = set(Base.metadata.tables.keys())
    
    missing_tables = required_tables - set(existing_tables)
    
    if missing_tables:
        logger.info(f"Missing tables: {missing_tables}")
        return False
    return True

def setup_dummy_data(db_session: Session):
    logger.info("Setting up dummy data...")

    user_service = UserService(db_session)
    user_map_service = UserMapService(db_session)

    # 1. 더미 사용자 생성 (user_id = 1)
    dummy_user_str_id = "testuser1"
    existing_user = user_service.get_user_by_userid(dummy_user_str_id)

    if not existing_user:
        hashed_password = bcrypt.hashpw("testpassword".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        dummy_user_data = UserData(
            user_name="테스트환자",
            phone="010-1234-5678",
            birth=19800101,
            gender="male"
        )
        new_user = User(
            user_id=dummy_user_str_id,
            password=hashed_password,
            type=USER_TYPE_ENUM[0], # patient
            data=dummy_user_data.model_dump()
        )
        user_service.create_user(new_user)
        logger.info(f"Created dummy user: {new_user.user_id} with ID: {new_user.id}")
        created_user_id = new_user.id
    else:
        logger.info(f"Dummy user {dummy_user_str_id} already exists with ID: {existing_user.id}.")
        created_user_id = existing_user.id

    # 2. 더미 UserMap 생성 (user1_id = dummy_user_id, user2_id는 일단 동일하게 설정)
    # 실제 환경에서는 user2_id는 다른 사용자 ID가 되어야 함
    existing_user_map = user_map_service.get_user_map_by_user_id(created_user_id)

    if not existing_user_map:
        new_user_map = UserMap(
            user1_id=created_user_id,
            user2_id=created_user_id, # FIXME: 실제로는 다른 유저 ID로 변경 필요
            relation=USER_RELATION_ENUM[0], # caregiver
            is_uploaded=False,
            data={}
        )
        user_map_service.create_user_map(new_user_map)
        logger.info(f"Created dummy user map for user {created_user_id}")
    else:
        logger.info(f"Dummy user map for user {created_user_id} already exists.")

@app.on_event("startup")
async def startup_event():
    """FastAPI 시작 시 데이터베이스 연결 확인 및 스키마 생성"""
    try:
        # 데이터베이스 연결 확인
        logger.info("Checking database connection...")
        if not check_database_connection(db.engine):
            raise Exception("Database connection failed")
        logger.info("Database connection successful")
        
        # 테이블 존재 여부 확인
        if check_tables_exist(db.engine):
            logger.info("All database schemas already exist. Skipping creation.")
        else:
            logger.info("Creating missing database schemas...")
            Base.metadata.create_all(bind=db.engine)
            logger.info("Database schemas created successfully")
            
        # 더미 데이터 설정
        with db.session() as session:
            setup_dummy_data(session)
            
    except Exception as e:
        logger.error(f"Failed to initialize database: {e}")
        raise

@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI!"}

app.include_router(home_router)
app.include_router(progresslog_router)
app.include_router(report_router)
app.include_router(generate_gyoan_router)
app.include_router(user_router)
app.include_router(user_map_router)
app.include_router(user_map_feedback_router)
app.include_router(user_gyoan_map_router)
app.include_router(gyoan_router)
app.include_router(badge_router)
