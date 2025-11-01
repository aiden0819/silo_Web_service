[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/T3W3QeQp)

# silosiro-monorepo 사용 가이드

## 브랜치 구조
각 서비스는 별도의 브랜치로 관리됩니다.
- `server-node` : Node.js 백엔드
- `server-py`   : Python 백엔드
- `front`       : 프론트엔드

## 작업 및 PR 프로세스
1. fork한 후 개인 권격레포에서 commit을 관리합니다.
1. 작업단위의 commit을 모읍니다.
1. classroom repo와 개인 원격 레포의 sync를 맞춥니다.
1. Pull Request(PR)을 생성합니다.

## 배포
- 배포는 **Docker**를 사용합니다.
