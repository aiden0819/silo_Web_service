// 공통 혼자하기 세션 로직 훅 (오디오 + 퀴즈 엔진 + 캐릭터 피드백 조합)
import { useNavigate } from "react-router-dom";
import { useGyoanAudio } from "./useGyoanAudio";
import { useQuizEngine } from "./useQuizEngine";
import { useCharacterFeedback } from "./useCharacterFeedback";
import type { GyoanType, WordItem } from "../../../components/GyoanMap/types";
import gyoanDescJson from "../../../assets/lecture/texts/gyoan_data/desc.json";
import { SINGLE_PLAN_GYOAN_CONFIGS } from "../gyoanMap";

const TOTAL_STEPS = 8;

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
  };
}

const gyoanDesc = gyoanDescJson as Record<string, { desc: string }>;

// 교안 타입별 이미지 리소스 매핑
const imageModulesByType: Partial<
  Record<GyoanType, Record<string, string>>
> = {
  그림보고이름: import.meta.glob(
    "../../../assets/lecture/image/그림보고이름/*.png",
    {
      eager: true,
      import: "default",
    }
  ) as Record<string, string>,
  그림보고문장: import.meta.glob(
    "../../../assets/lecture/image/그림보고문장/*.png",
    {
      eager: true,
      import: "default",
    }
  ) as Record<string, string>,
};

export function useSinglePlanSession(
  activeType: GyoanType
): UseSinglePlanSessionResult {
  const navigate = useNavigate();
  const gyoanConfig = SINGLE_PLAN_GYOAN_CONFIGS[activeType];
  const gyoanWords = gyoanConfig.wordsJson;

  // 퀴즈 엔진: 문제 셔플, 인덱스/진행도 관리
  const {
    currentIndex,
    setCurrentIndex,
    currentWord,
    totalSteps,
    progressPercentage,
  } = useQuizEngine(gyoanWords.words, TOTAL_STEPS);

  // 오디오 제어: desc 안내 + 단어/문장 음성
  const { playDescAudio, playWordAudio } = useGyoanAudio(
    activeType,
    gyoanConfig.wordAudioSrc
  );

  // 캐릭터 피드백: 정답/오답 상태에 따른 이미지 전환
  const {
    characterImage,
    showCorrectFeedback,
    showIncorrectFeedback,
  } = useCharacterFeedback();

  const handleBack = () => {
    navigate("/single_plan");
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const next = prev + 1;
      if (next >= totalSteps) {
        navigate("/single_plan");
        return prev;
      }
      return next;
    });
  };

  const handleAnswerSelect = (answer: string) => {
    if (!currentWord) return;

    const options = currentWord.data.option;
    const correctAnswer = options[currentWord.data.a_idx];

    // 문장 빈칸 / 예아니오: 문장 음성은 카드 전용 페이지에서 제어, 여기서는 인덱스만 이동
    if (activeType === "문장빈칸" || activeType === "예아니오") {
      if (answer === correctAnswer) {
        showCorrectFeedback();
        setTimeout(() => {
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
        showIncorrectFeedback();
      }
      return;
    }

    if (answer === correctAnswer) {
      // 기본 유형: 현재 단어/문장 음성 재생 + 캐릭터 피드백
      showCorrectFeedback();
      playWordAudio(currentWord);

      const startVal = Number.parseInt(
        currentWord.sound.start || "0",
        10
      );
      const endVal = Number.parseInt(currentWord.sound.end || "0", 10);
      const wordDurationMs =
        Math.max(endVal - startVal, 0) * 10;
      const delayMs = Math.max(wordDurationMs, 1500);

      setTimeout(() => {
        setCurrentIndex((prev) => {
          const next = prev + 1;
          if (next >= totalSteps) {
            navigate("/single_plan");
            return prev;
          }
          return next;
        });
      }, delayMs);
    } else {
      showIncorrectFeedback();
    }
  };

  const descEntry = gyoanDesc[activeType];
  const lessonTitle =
    descEntry?.desc ?? "그림을 보고 이름을 골라보세요.";

  const resolveImageSrc = (word?: WordItem): string => {
    if (!word) return "";

    const modules = imageModulesByType[activeType];
    if (!modules) return "";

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
        correctAnswer:
          currentWord.data.option[currentWord.data.a_idx],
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
    },
  };
}


