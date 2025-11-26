#!/bin/bash

PORT=20398
LOG_FILE="fastapi_20398.log"

echo "Starting FastAPI server on port $PORT in the background..."

# nohup: 세션이 끊어져도 실행을 유지
# > $LOG_FILE 2>&1: 표준 출력과 에러를 로그 파일로 리다이렉션
# &: 명령을 백그라운드에서 실행
nohup uvicorn main:app --host 0.0.0.0 --port $PORT > $LOG_FILE 2>&1 &

echo "Check $LOG_FILE for server logs."