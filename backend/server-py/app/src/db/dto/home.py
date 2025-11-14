from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from ..schemas.user_map import UserMapData
from ..schemas.progress_log import EvaluationScores
from ..schemas.user_map_feedback import UserMapFeedBackData


class HomeResponseDTO(BaseModel):
    userMapdata :UserMapData
    recentScore: EvaluationScores
    usermapFeedbackData :UserMapFeedBackData