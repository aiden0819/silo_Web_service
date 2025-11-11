from __future__ import annotations
from typing import Dict, Any

MAX_SCORE = {"ddaram": 20.0, "ssro": 20.0, "aladg": 20.0, "ermdg": 20.0}

LABELS = {"ddaram": "따라 말하기", "ssro": "스스로 말하기", "aladg": "알아듣기", "ermdg": "이름대기"}

INTENSITY_MAP = {"깡총깡총": "주 4회", "차근차근": "주 2회"}


def build_diagnosis_score_text(evaluation_scores: Dict[str, Any], diagnosis: Dict[str, Any]):
    lines = []

    # 영역별 점수
    for k in ("ddaram", "ssro", "aladg", "ermdg"):
        if k in evaluation_scores:
            label = LABELS.get(k, k)
            cur = evaluation_scores.get(k)
            mx  = MAX_SCORE.get(k, "")
            lines.append(f"- {label} : {cur} / {mx}")

    # 종합/기타
    if "score" in diagnosis:
        lines.append(f"- 진단 점수 : {diagnosis['score']}")
    if "overall" in evaluation_scores:
        lines.append(f"- 종합 점수 : {evaluation_scores['overall']}")
    if "disease_name" in diagnosis:
        lines.append(f"- 진단명 : {diagnosis['disease_name']}")
    if "objective" in diagnosis:
        lines.append(f"- 재활 목표 : {diagnosis['objective']}")

    # 강도 변환
    intensity = diagnosis.get("intensity")
    if "occurrence" in diagnosis:
        lines.append(f"- 발병일 : {diagnosis['occurrence']}")
    if intensity:
        weekly = INTENSITY_MAP.get(intensity, intensity)
        lines.append(f"- 훈련 강도 : {weekly}")
    if "gyoan_level" in diagnosis:
        lines.append(f"- 교안 난이도 : {diagnosis['gyoan_level']}")
    
    result = "\n".join(lines)
    print(f"환자 정보 양식 변경됨 \n{result}")
    return result