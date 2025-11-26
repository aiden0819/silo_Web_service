// 오디오 제어 훅: desc 안내 음성 + 교안별 단어/문장 음성
import { useEffect, useRef } from "react";
import descAudioSrc from "../../../assets/lecture/sounds/교안설명.wav";
import gyoanDescJson from "../../../assets/lecture/texts/gyoan_data/desc.json";
import type {
  DescJson,
  GyoanType,
  WordItem,
} from "../../../components/GyoanMap/types";

const gyoanDesc = gyoanDescJson as DescJson;

export interface UseGyoanAudioResult {
  playDescAudio: () => void;
  playWordAudio: (word?: WordItem) => void;
}

export function useGyoanAudio(
  type: GyoanType,
  wordAudioSrc?: string
): UseGyoanAudioResult {
  const descAudioRef = useRef<HTMLAudioElement | null>(null);
  const wordAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    descAudioRef.current = new Audio(descAudioSrc);
    if (wordAudioSrc) {
      wordAudioRef.current = new Audio(wordAudioSrc);
    }

    return () => {
      if (descAudioRef.current) {
        descAudioRef.current.pause();
        descAudioRef.current = null;
      }
      if (wordAudioRef.current) {
        wordAudioRef.current.pause();
        wordAudioRef.current = null;
      }
    };
  }, [wordAudioSrc]);

  const playDescAudio = () => {
    const entry = gyoanDesc[type];
    if (!entry || !descAudioRef.current) return;

    const { start, end } = entry.sound;
    const startSec = Number.parseInt(start || "0", 10) / 100;
    const endSec = Number.parseInt(end || "0", 10) / 100;
    const duration = Math.max(endSec - startSec, 0);

    const audio = descAudioRef.current;
    audio.currentTime = startSec;
    void audio.play();

    if (duration > 0) {
      setTimeout(() => {
        audio.pause();
      }, duration * 1000);
    }
  };

  const playWordAudio = (word?: WordItem) => {
    if (!word || !wordAudioRef.current) return;

    const { start, end } = word.sound;
    const startSec = Number.parseInt(start || "0", 10) / 100;
    const endSec = Number.parseInt(end || "0", 10) / 100;

    const audio = wordAudioRef.current;
    audio.currentTime = startSec;
    void audio.play();

    const duration = Math.max(endSec - startSec, 0);
    if (duration > 0) {
      setTimeout(() => {
        audio.pause();
      }, duration * 1000);
    }
  };

  return {
    playDescAudio,
    playWordAudio,
  };
}


