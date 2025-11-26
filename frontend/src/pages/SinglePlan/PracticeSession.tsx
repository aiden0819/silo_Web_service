// src/pages/SinglePlan/PracticeSession.tsx
// useSinglePlanSession 훅에서 받아서 사용
import { useParams } from "react-router-dom";
import type { GyoanType } from "../../components/GyoanMap/types";
import ImageNameSession from "./CardGyoan/ImageNameSession";
import SentenceGapSession from "./CardGyoan/SentenceGapSession";
import YesNoSession from "./CardGyoan/YesNoSession";
import ImageSentenceSession from "./CardGyoan/ImageSentenceSession";
import PronunciationSession from "./CardGyoan/PronunciationSession";

export default function PracticeSession() {
  const { gyoanType } = useParams<{ gyoanType?: GyoanType }>();
  const activeType: GyoanType =
    (gyoanType as GyoanType) || "그림보고이름";

  if (activeType === "문장빈칸") {
    return <SentenceGapSession />;
  }

  if (activeType === "예아니오") {
    return <YesNoSession />;
  }

  if (activeType === "그림보고문장") {
    return <ImageSentenceSession />;
  }

  if (activeType === "발음") {
    return <PronunciationSession />;
  }

  // 기본: 이미지 보고 이름 말하기
  return <ImageNameSession />;
}
