import logging
from fastapi import FastAPI
from sqlalchemy import inspect, text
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
from routes.pose_detect import router as pose_detector
from src.db.db import Database
from src.db.schemas.base import Base
from src.db.setup_dummy_data import setup_dummy_data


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


@app.on_event("startup")
async def startup_event():
    """FastAPI 시작 시 데이터베이스 연결 확인 및 스키마 생성"""
    try:
        # 데이터베이스 연결 확인
        logger.info("Checking database connection...")
        if not check_database_connection(db.engine):
            raise Exception("Database connection failed")
        logger.info("Database connection successful")
        logger.info(f"Database in use : {db.engine.url!s}")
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
app.include_router(pose_detector)
