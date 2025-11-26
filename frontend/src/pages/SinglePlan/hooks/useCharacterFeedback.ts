// 캐릭터 피드백 훅: 캐릭터 이미지 상태 및 정답/오답 피드백 제어
import { useState } from "react";
import idleGif from "../../../assets/gifs/idle.gif";
import greet2Gif from "../../../assets/gifs/greet2.gif";
import talkingGif from "../../../assets/gifs/talking.gif";

export interface UseCharacterFeedbackResult {
  characterImage: string;
  showCorrectFeedback: (durationMs?: number) => void;
  showIncorrectFeedback: (durationMs?: number) => void;
}

export function useCharacterFeedback(): UseCharacterFeedbackResult {
  const [characterImage, setCharacterImage] = useState<string>(idleGif);

  const showCorrectFeedback = (durationMs = 1500) => {
    setCharacterImage(greet2Gif);
    setTimeout(() => {
      setCharacterImage(idleGif);
    }, durationMs);
  };

  const showIncorrectFeedback = (durationMs = 2800) => {
    setCharacterImage(talkingGif);
    setTimeout(() => {
      setCharacterImage(idleGif);
    }, durationMs);
  };

  return {
    characterImage,
    showCorrectFeedback,
    showIncorrectFeedback,
  };
}


