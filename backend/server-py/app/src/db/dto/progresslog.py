from datetime import datetime, timezone
from typing import Dict, List, Optional, Literal, Any, TYPE_CHECKING, get_args

from pydantic import BaseModel, Field, model_validator

from ..schemas.progress_log import PROGRESS_LOG_TYPE_ENUM

if TYPE_CHECKING:
    from ..schemas.progress_log import ProgressLog

ProgressLogType = Literal["roadmap", "solo_training", "hwasang_trainig"]

if set(get_args(ProgressLogType)) != set(PROGRESS_LOG_TYPE_ENUM):
    raise ValueError("PROGRESS_LOG_TYPE_ENUM과 ProgressLogType 타입 힌트가 일치하지 않습니다.")


class EvaluationScoresDTO(BaseModel):
    overall: float = Field(..., description="전체 점수")
    ddaram: float = Field(..., description="따라쓰기 점수")
    ssro: float = Field(..., description="스스로말하기 점수")
    aladg: float = Field(..., description="알아듣기 점수")
    ermdg: float = Field(..., description="이름말하기 점수")
    active_score: Optional[float] = Field(None, description="활동 점수")


class RoadmapEvaluationDTO(BaseModel):
    id: int = Field(..., description="교안 ID")
    type: str = Field(..., description="교안 타입")
    level: int = Field(..., description="교안 레벨")
    evaluation_type: str = Field(..., description="평가 타입")
    active_score: Optional[float] = Field(None, description="활동 점수")
    score: float = Field(..., description="교안 점수")
    time_stamp: Optional[str] = Field(None, description="평가 시각 ISO 문자열")


class RoadmapDataDTO(BaseModel):
    name: str = Field(..., description="로드맵 이름")
    completed: bool = Field(..., description="로드맵 완료 여부")
    gyoans: List[RoadmapEvaluationDTO] = Field(default_factory=list, description="교안 평가 목록")
    evaluation: EvaluationScoresDTO = Field(..., description="로드맵 평가 점수")


class ProgressLogDataDTO(BaseModel):
    user_id: int = Field(..., ge=1, description="사용자 ID")
    is_diagnosis: bool = Field(..., description="진단 로그 여부")
    roadmap: Optional[RoadmapDataDTO] = Field(None, description="로드맵 데이터")
    evaluation: Optional[EvaluationScoresDTO] = Field(None, description="진단 평가 점수")
    extra: Dict[str, Any] = Field(default_factory=dict, description="추가 데이터")

    @model_validator(mode="after")
    def validate_data(self):
        if self.is_diagnosis:
            if not self.evaluation:
                raise ValueError("진단 로그인 경우 evaluation 필드가 필요합니다.")
            if self.roadmap:
                raise ValueError("진단 로그인 경우 roadmap 데이터는 포함할 수 없습니다.")
        else:
            if not self.roadmap:
                raise ValueError("로드맵 로그인 경우 roadmap 데이터가 필요합니다.")
            if self.evaluation:
                raise ValueError("로드맵 로그인 경우 evaluation 데이터는 포함할 수 없습니다.")
        return self


def current_utc_time() -> datetime:
    return datetime.now(timezone.utc)


class CreateProgressLogRequestDTO(BaseModel):
    user_id: int = Field(..., ge=1, description="로그를 생성할 사용자 ID")
    type: ProgressLogType = Field(..., description="진행 로그 타입")
    started_at: datetime = Field(default_factory=current_utc_time, description="로그 시작 시각")
    data: ProgressLogDataDTO = Field(..., description="진행 로그 상세 데이터")

    @model_validator(mode="after")
    def validate_user_id(self):
        if self.data.user_id != self.user_id:
            raise ValueError("요청 user_id와 data.user_id가 일치해야 합니다.")
        return self


class CreateProgressLogResponseDTO(BaseModel):
    id: int = Field(..., description="생성된 진행 로그 ID")
    user_id: int = Field(..., description="사용자 ID")
    type: ProgressLogType = Field(..., description="진행 로그 타입")
    started_at: datetime = Field(..., description="로그 시작 시각")
    data: ProgressLogDataDTO = Field(..., description="진행 로그 상세 데이터")
    created_at: datetime = Field(..., description="생성 시각")
    updated_at: datetime = Field(..., description="수정 시각")

    model_config = {"from_attributes": True}

    @classmethod
    def from_model(cls, progress_log: "ProgressLog") -> "CreateProgressLogResponseDTO":
        from ..schemas.progress_log import ProgressLog as ProgressLogModel  # 지연 로딩을 위한 지역 import

        if not isinstance(progress_log, ProgressLogModel):
            raise TypeError("ProgressLog 모델 인스턴스가 필요합니다.")

        raw_data: Dict[str, Any] = progress_log.data or {}
        progress_data = ProgressLogDataDTO(**raw_data)

        return cls(
            id=progress_log.id,
            user_id=progress_log.user_id,
            type=progress_log.type,  # type: ignore[arg-type]
            started_at=progress_log.started_at,
            data=progress_data,
            created_at=progress_log.created_at,
            updated_at=progress_log.updated_at,
        )
