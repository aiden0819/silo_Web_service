// 퀴즈 엔진 훅: 랜덤 8개 추출, 현재 인덱스/진행도 관리
import { useEffect, useState } from "react";
import type { WordItem } from "../../../components/GyoanMap/types";

export interface UseQuizEngineResult {
  quizWords: WordItem[];
  currentIndex: number;
  setCurrentIndex: (updater: (prev: number) => number) => void;
  currentWord?: WordItem;
  totalSteps: number;
  progressPercentage: number;
}

export function useQuizEngine(
  words: WordItem[],
  totalStepsTarget = 8
): UseQuizEngineResult {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [quizWords, setQuizWords] = useState<WordItem[]>(() => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, totalStepsTarget);
  });

  useEffect(() => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    setQuizWords(shuffled.slice(0, totalStepsTarget));
    setCurrentIndex(0);
  }, [words, totalStepsTarget]);

  const totalSteps = quizWords.length || 1;
  const currentWord = quizWords[currentIndex];
  const progressPercentage = ((currentIndex + 1) / totalSteps) * 100;

  return {
    quizWords,
    currentIndex,
    setCurrentIndex: (updater) => {
      setCurrentIndex((prev) => {
        const next = updater(prev);
        if (next < 0) return 0;
        if (next >= totalSteps) return totalSteps - 1;
        return next;
      });
    },
    currentWord,
    totalSteps,
    progressPercentage,
  };
}


