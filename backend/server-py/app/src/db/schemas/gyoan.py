from typing import List, Dict, Optional
from sqlalchemy.orm import Mapped, mapped_column
import sqlalchemy as sa
from typing import Dict, List, Optional
from .base import Base, TimestampMixin  # base 모듈 가정

GYOAN_TYPE_ENUM = [
    '같은글자', '그림보고이름', '예아니오', '발음', '자동구어', 
    '지시수행', '동의어', '반의어', '짝있는단어', '문장빈칸', '그림보고문장'
]
LEVEL_ENUM = ['1', '2', '3']
EVALUATION_TYPE_ENUM = ['따라말하기', '스스로말하기', '알아듣기', '이름대기']

class Gyoan(Base, TimestampMixin):
    __tablename__ = 'gyoan'

    id: Mapped[int] = mapped_column(sa.Integer, primary_key=True, autoincrement=True)
    
    title: Mapped[str] = mapped_column(sa.String(200), nullable=False)
    
    is_user_created: Mapped[bool] = mapped_column(sa.Boolean, nullable=False)
    
    type: Mapped[str] = mapped_column(
        sa.Enum(*GYOAN_TYPE_ENUM, name='gyoan_type_enum', create_type=False),
        nullable=False
    )
    
    level: Mapped[str] = mapped_column(
        sa.Enum(*LEVEL_ENUM, name='level_enum', create_type=False),
        nullable=False
    )
    
    evaluation_type: Mapped[str] = mapped_column(
        sa.Enum(*EVALUATION_TYPE_ENUM, name='evaluation_type_enum', create_type=False),
        nullable=False
    )
    
    # 'data' 필드: GyoanData 구조를 담는 JSON 타입
    data: Mapped[Optional[Dict]] = mapped_column(sa.JSON, nullable=True) 
    
    # 'words' 필드: GyoanWords 구조를 담는 JSON 타입
    words: Mapped[Optional[Dict]] = mapped_column(sa.JSON, nullable=True)
# --- 1. SoundInfo 클래스 ---
class SoundInfo:
    """사운드 경로 및 시작/종료 시간 정보"""
    path: str
    start: int
    end: int

    def __init__(self, path: str, start: int, end: int):
        self.path = path
        self.start = start
        self.end = end

# --- 2. DescItem 클래스 ---
class DescItem:
    """교안 설명의 개별 항목"""
    word: str
    sound: SoundInfo

    def __init__(self, word: str, sound_data: Dict):
        self.word = word
        # Dict 데이터를 SoundInfo 클래스로 변환하여 저장
        self.sound = SoundInfo(
            path=sound_data.get("path", ""),
            start=sound_data.get("start", 0),
            end=sound_data.get("end", 0)
        )

# --- 3. GyoanData 클래스 (data 필드 구조) ---
class GyoanData:
    """교안의 'data' 필드 내부 구조 (DescItem 목록)"""
    desc: List[DescItem]

    def __init__(self, data: Dict):
        # JSON 데이터의 desc 배열을 DescItem 클래스 목록으로 변환
        self.desc = [DescItem(word=item["word"], sound_data=item["sound"]) for item in data.get("desc", [])]

# --- 4. WordData 클래스 ---
class WordData:
    """단어 항목 내의 문제 데이터 (선택지, 정답)"""
    word: str
    option: List[str]
    a_idx: int

    def __init__(self, data: Dict):
        self.word = data.get("word", "")
        self.option = data.get("option", [])
        self.a_idx = data.get("a_idx", 0)

# --- 5. WordItem 클래스 ---
class WordItem:
    """교안 단어 목록의 개별 항목"""
    word: str
    image: str
    sound: SoundInfo
    data: WordData

    def __init__(self, item: Dict):
        self.word = item.get("word", "")
        self.image = item.get("image", "")
        
        sound_data = item.get("sound", {})
        self.sound = SoundInfo(
            path=sound_data.get("path", ""),
            start=sound_data.get("start", 0),
            end=sound_data.get("end", 0)
        )
        
        self.data = WordData(item.get("data", {}))

# --- 6. GyoanWords 클래스 (words 필드 구조) ---
class GyoanWords:
    """교안의 'words' 필드 내부 구조 (기본 경로 및 WordItem 목록)"""
    base_path: Dict[str, str] # {"img": "...", "sound": "..."}
    words: List[WordItem]

    def __init__(self, data: Dict):
        self.base_path = data.get("base_path", {})
        # JSON 데이터의 words 배열을 WordItem 클래스 목록으로 변환
        self.words = [WordItem(item) for item in data.get("words", [])]
        
GYOAN_TYPE_ENUM = [
    '같은글자', '그림보고이름', '예아니오', '발음', '자동구어', 
    '지시수행', '동의어', '반의어', '짝있는단어', '문장빈칸', '그림보고문장'
]
LEVEL_ENUM = ['1', '2', '3']
EVALUATION_TYPE_ENUM = ['따라말하기', '스스로말하기', '알아듣기', '이름대기']


