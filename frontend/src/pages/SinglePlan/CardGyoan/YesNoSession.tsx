// 예/아니오 고르기 세션
import { useEffect, useState } from "react";
import PracticeHeader from "../PracticeHeader";
import PracticeBody from "../PracticeBody";
import { useSinglePlanSession } from "../hooks/useSinglePlanSession";
import gyoanDescJson from "../../../assets/lecture/texts/gyoan_data/desc.json";
import type { DescJson } from "../../../components/GyoanMap/types";

const gyoanDesc = gyoanDescJson as DescJson;

export default function YesNoSession() {
  const { headerProps, bodyProps, helpers } =
    useSinglePlanSession("예아니오");

  const {
    type,
    currentIndex,
    currentWord,
    playDescAudio,
    playWordAudio,
  } = helpers;

  const [hasPlayedDesc, setHasPlayedDesc] = useState(false);
  const [lastPlayedIndex, setLastPlayedIndex] = useState<number | null>(
    null
  );

  // 예/아니오 전용:
  // - 처음(0번 문제): desc 안내 전체 + 1초 후 첫 질문 문장 음성
  // - 이후(1번 문제부터): 각 문제마다 문장 음성을 한 번만 자동 재생
  useEffect(() => {
    if (type !== "예아니오") return;
    if (!currentWord) return;

    const isFirstQuestion = currentIndex === 0;

    // 이미 이 인덱스에서 문장 음성을 재생했다면 다시 재생하지 않음
    if (lastPlayedIndex === currentIndex) return;

    if (isFirstQuestion && !hasPlayedDesc) {
      const descEntry = gyoanDesc["예아니오"];
      const start = descEntry?.sound?.start || "0";
      const end = descEntry?.sound?.end || "0";
      const descDurationMs = Math.max(
        Number.parseInt(end, 10) - Number.parseInt(start, 10),
        0
      ) * 10;

      setHasPlayedDesc(true);
      playDescAudio();

      const timeoutId = window.setTimeout(() => {
        playWordAudio(currentWord);
        setLastPlayedIndex(currentIndex);
      }, descDurationMs + 1000);

      return () => window.clearTimeout(timeoutId);
    }

    if (!isFirstQuestion) {
      const timeoutId = window.setTimeout(() => {
        playWordAudio(currentWord);
        setLastPlayedIndex(currentIndex);
      }, 1000);

      return () => window.clearTimeout(timeoutId);
    }

    return;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, currentIndex, currentWord, hasPlayedDesc, lastPlayedIndex]);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <PracticeHeader {...headerProps} />
      <PracticeBody {...bodyProps} />
    </div>
  );
}

