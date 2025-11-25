// 공통 혼자하기 세션 로직 훅
import { useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { useNavigate } from "react-router-dom";
import gyoanDescJson from "../../assets/lecture/texts/gyoan_data/desc.json";
import descAudioSrc from "../../assets/lecture/sounds/교안설명.wav";
import idleGif from "../../assets/gifs/idle.gif";
import greet2Gif from "../../assets/gifs/greet2.gif";
import talkingGif from "../../assets/gifs/talking.gif";
import type {
  DescJson,
  GyoanType,
  WordItem,
} from "../../components/GyoanMap/types";
import { SINGLE_PLAN_GYOAN_CONFIGS } from "./gyoanMap";

const TOTAL_STEPS = 8;

const gyoanDesc = gyoanDescJson as DescJson;

// 교안 타입별 이미지 리소스 매핑
const imageModulesByType: Partial<
  Record<GyoanType, Record<string, string>>
> = {
  그림보고이름: import.meta.glob(
    "../../assets/lecture/image/그림보고이름/*.png",
    {
      eager: true,
      import: "default",
    }
  ) as Record<string, string>,
  그림보고문장: import.meta.glob(
    "../../assets/lecture/image/그림보고문장/*.png",
    {
      eager: true,
      import: "default",
    }
  ) as Record<string, string>,
};

interface UseSinglePlanSessionResult {
  headerProps: {
    title: string;
    currentIndex: number;
    totalSteps: number;
    onBack: () => void;
    onPrev: () => void;
    onNext: () => void;
  };
  bodyProps: {
    lessonData: {
      title: string;
      image: string;
      options: string[];
      correctAnswer: string;
    };
    onAnswerSelect: (answer: string) => void;
    characterImage: string;
    progressPercentage: number;
    contentType: "image" | "sentence";
    contentData: string;
  };
  helpers: {
    type: GyoanType;
    currentIndex: number;
    currentWord?: WordItem;
    playDescAudio: () => void;
    playWordAudio: (word?: WordItem) => void;
    totalSteps: number;
    setCurrentIndex: Dispatch<SetStateAction<number>>;
    setCharacterImage: Dispatch<SetStateAction<string>>;
  };
}

export function useSinglePlanSession(activeType: GyoanType): UseSinglePlanSessionResult {
  const navigate = useNavigate();
  const gyoanConfig = SINGLE_PLAN_GYOAN_CONFIGS[activeType];
  const gyoanWords = gyoanConfig.wordsJson;

  // 0 기반 인덱스로 현재 문제 위치 관리
  const [currentIndex, setCurrentIndex] = useState(0);
  const [characterImage, setCharacterImage] = useState<string>(idleGif);

  // 처음 마운트 시 한 번만 랜덤으로 8개 뽑기
  const [quizWords, setQuizWords] = useState<WordItem[]>(() => {
    const shuffled = [...gyoanWords.words].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, TOTAL_STEPS);
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wordAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(descAudioSrc);
    if (gyoanConfig.wordAudioSrc) {
      wordAudioRef.current = new Audio(gyoanConfig.wordAudioSrc);
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (wordAudioRef.current) {
        wordAudioRef.current.pause();
        wordAudioRef.current = null;
      }
    };
  }, [gyoanConfig.wordAudioSrc]);

  // 교안 타입이 변경될 때마다 문제/인덱스를 리셋
  useEffect(() => {
    const shuffled = [...gyoanWords.words].sort(() => Math.random() - 0.5);
    setQuizWords(shuffled.slice(0, TOTAL_STEPS));
    setCurrentIndex(0);
  }, [gyoanWords]);

  const playDescAudio = () => {
    const entry = gyoanDesc[activeType];
    if (!entry || !audioRef.current) return;

    const { start, end } = entry.sound;
    const startSec = Number.parseInt(start || "0", 10) / 100;
    const endSec = Number.parseInt(end || "0", 10) / 100;
    const duration = Math.max(endSec - startSec, 0);

    const audio = audioRef.current;
    audio.currentTime = startSec;
    void audio.play();

    if (duration > 0) {
      setTimeout(() => {
        audio.pause();
      }, duration * 1000);
    }
  };

  // 현재 단어에 해당하는 발음/문장 음성 재생
  const currentWord = quizWords[currentIndex];

  const playWordAudio = (word?: WordItem) => {
    const target = word ?? currentWord;
    if (!target || !wordAudioRef.current) return;

    const { start, end } = target.sound;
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

  // 첫 진입 시 안내 음성 재생 (문장빈칸은 별도 로직에서 처리)
  useEffect(() => {
    if (activeType !== "문장빈칸") {
      playDescAudio();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeType]);

  const totalSteps = quizWords.length;

  const handleAnswerSelect = (answer: string) => {
    if (!currentWord) return;

    const options = currentWord.data.option;
    const correctAnswer = options[currentWord.data.a_idx];

    // 문장 빈칸 전용: 정답 시 문장 음성은 재생하지 않고, 캐릭터 피드백 후 다음 문제로만 이동
    if (activeType === "문장빈칸") {
      if (answer === correctAnswer) {
        setCharacterImage(greet2Gif);
        setTimeout(() => {
          setCharacterImage(idleGif);

          setCurrentIndex((prev) => {
            const next = prev + 1;
            if (next >= totalSteps) {
              navigate("/single_plan");
              return prev;
            }
            return next;
          });
        }, 1500);
      } else {
        setCharacterImage(talkingGif);
        setTimeout(() => {
          setCharacterImage(idleGif);
        }, 2800);
      }

      return;
    }

    if (answer === correctAnswer) {
      // 기본 유형: 현재 단어/문장 음성 재생, 캐릭터 축하 애니메이션
      setCharacterImage(greet2Gif);
      playWordAudio(currentWord);

      // 단어/문장 음성 길이(또는 최소 1.5초) 이후에 다음 교안으로 이동하고, 다음 교안의 안내 음성을 재생
      const startVal = Number.parseInt(currentWord.sound.start || "0", 10);
      const endVal = Number.parseInt(currentWord.sound.end || "0", 10);
      const wordDurationMs = Math.max(endVal - startVal, 0) * 10; // (/100초 * 1000ms)
      const delayMs = Math.max(wordDurationMs, 1500);

      setTimeout(() => {
        setCharacterImage(idleGif);

        let advanced = false;
        setCurrentIndex((prev) => {
          const next = prev + 1;
          if (next >= totalSteps) {
            navigate("/single_plan");
            return prev;
          }
          advanced = true;
          return next;
        });

        if (advanced) {
          // 다음 교안 안내 음성
          playDescAudio();
        }
      }, delayMs);
    } else {
      // 오답: 캐릭터 말하기(또는 피드백) 애니메이션만 잠시 재생
      setCharacterImage(talkingGif);
      setTimeout(() => {
        setCharacterImage(idleGif);
      }, 2800);
    }
  };

  const handleBack = () => {
    navigate("/single_plan");
  };

  // 수동으로 문제 이전/다음으로 이동
  const handlePrev = () => {
    // 이전 문제로 이동
    setCurrentIndex((prev) => {
      const next = prev - 1;
      if (next < 0) return 0;
      return next;
    });
  };

  const handleNext = () => {
    // 다음 문제로 이동
    setCurrentIndex((prev) => {
      const next = prev + 1;
      if (next >= totalSteps) {
        navigate("/single_plan");
        return prev;
      }
      return next;
    });
  };

  const progressPercentage = ((currentIndex + 1) / totalSteps) * 100;

  const descEntry = gyoanDesc[activeType];
  const lessonTitle =
    descEntry?.desc ?? "그림을 보고 이름을 골라보세요.";

  // JSON의 image 필드를 실제 PNG 자원 경로로 매핑
  const resolveImageSrc = (word?: WordItem): string => {
    if (!word) return "";

    const modules = imageModulesByType[activeType];
    if (!modules) return "";

    // JSON에는 '*.json'으로 되어 있으므로 확장자를 '.png'로 교체
    const fileName = word.image.replace(/\.json$/i, ".png");

    const entry = Object.entries(modules).find(([path]) =>
      path.endsWith(`/${fileName}`)
    );

    return entry ? entry[1] : "";
  };

  const isImageType =
    activeType === "그림보고이름" || activeType === "그림보고문장";
  const contentType: "image" | "sentence" = isImageType
    ? "image"
    : "sentence";

  const getSentenceContent = (word?: WordItem): string => {
    if (!word) return "";

    // 문장 빈칸: 정답 부분을 글자 수에 맞는 밑줄로 치환
    if (activeType === "문장빈칸") {
      const sentence = word.word;

      const match = sentence.match(/\((.+?)\)/);
      if (!match) return sentence;

      const answerText = match[1];
      const length = answerText.length;
      const blanks = "_".repeat(length);

      return sentence.replace(`(${answerText})`, ` ${blanks}`);
    }

    return word.word;
  };

  const contentData =
    contentType === "image"
      ? resolveImageSrc(currentWord)
      : getSentenceContent(currentWord);

  const lessonData = currentWord
    ? {
        title: lessonTitle,
        image: resolveImageSrc(currentWord),
        options: currentWord.data.option,
        correctAnswer: currentWord.data.option[currentWord.data.a_idx],
      }
    : {
        title: lessonTitle,
        image: "",
        options: [],
        correctAnswer: "",
      };

  return {
    headerProps: {
      title: lessonTitle,
      currentIndex,
      totalSteps,
      onBack: handleBack,
      onPrev: handlePrev,
      onNext: handleNext,
    },
    bodyProps: {
      lessonData,
      onAnswerSelect: handleAnswerSelect,
      characterImage,
      progressPercentage,
      contentType,
      contentData,
    },
    helpers: {
      type: activeType,
      currentIndex,
      currentWord,
      playDescAudio,
      playWordAudio,
      totalSteps,
      setCurrentIndex,
      setCharacterImage,
    },
  };
}


