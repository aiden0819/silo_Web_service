from fastapi import FastAPI
from routes.tts import router as tts_router
from src.db.db import Database
from src.db.schemas.base import Base
from sqlalchemy import inspect, text
import logging

# 모든 스키마 모델을 import하여 SQLAlchemy가 인식하도록 함
# schemas/__init__.py에서 모든 모델이 import됨
from src.db import schemas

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
        
        # 테이블 존재 여부 확인
        if check_tables_exist(db.engine):
            logger.info("All database schemas already exist. Skipping creation.")
        else:
            logger.info("Creating missing database schemas...")
            Base.metadata.create_all(bind=db.engine)
            logger.info("Database schemas created successfully")
            
    except Exception as e:
        logger.error(f"Failed to initialize database: {e}")
        raise

@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI!"}

app.include_router(tts_router)
