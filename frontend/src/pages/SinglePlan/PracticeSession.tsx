// src/pages/SinglePlan/PracticeSession.tsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import LessonSection from "../../pages/VideoCall/common/LessonSection";
import CharacterFeedback from "../../pages/VideoCall/patient/CharacterFeedback";
import gyoanWordsJson from "../../assets/lecture/texts/gyoan_word/그림보고이름.json";
import gyoanDescJson from "../../assets/lecture/texts/gyoan_data/desc.json";
import descAudioSrc from "../../assets/lecture/sounds/교안설명.wav";
import coffeeImage from "../../assets/lecture/image/그림보고이름/커피.png";

// JSON 구조 타입 정의
interface WordSound {
  start: string;
  end: string;
}

interface WordData {
  word: string;
  option: string[];
  a_idx: number;
}

interface WordItem {
  word: string;
  image: string;
  sound: WordSound;
  data: WordData;
}

interface GyoanWords {
  base_path: {
    img: string;
    sound: string;
  };
  words: WordItem[];
}

interface DescEntry {
  desc: string;
  sound: {
    start: string;
    end: string;
  };
}

type DescJson = Record<string, DescEntry>;

const GYOAN_TYPE = "그림보고이름";
const TOTAL_STEPS = 8;

const gyoanWords = gyoanWordsJson as GyoanWords;
const gyoanDesc = gyoanDescJson as DescJson;

export default function PracticeSession() {
  const navigate = useNavigate();
  // URL 파라미터는 현재 한 종류(그림보고이름)만 사용하므로 활용하지 않는다.
  // const { gyoanType } = useParams<{ gyoanType: string }>();

  // 0 기반 인덱스로 현재 문제 위치 관리
  const [currentIndex, setCurrentIndex] = useState(0);

  // 처음 마운트 시 한 번만 랜덤으로 8개 뽑기
  const [quizWords] = useState<WordItem[]>(() => {
    const shuffled = [...gyoanWords.words].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, TOTAL_STEPS);
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(descAudioSrc);
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const playDescAudio = () => {
    const entry = gyoanDesc[GYOAN_TYPE];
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

  // 첫 진입 시 안내 음성 한 번 재생
  useEffect(() => {
    playDescAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentWord = quizWords[currentIndex];
  const totalSteps = quizWords.length;

  const handleAnswerSelect = (answer: string) => {
    if (!currentWord) return;

    const options = currentWord.data.option;
    const correctAnswer = options[currentWord.data.a_idx];

    const correct = answer === correctAnswer;

    if (correct) {
      // 정답인 경우 안내 음성 재생 후 다음 문제로 이동
      playDescAudio();
      setTimeout(() => {
        setCurrentIndex((prev) => {
          const next = prev + 1;
          if (next >= totalSteps) {
            navigate("/single_plan");
            return prev;
          }
          return next;
        });
      }, 800);
    }
  };

  const handleBack = () => {
    navigate("/single_plan");
  };

  const handleNext = () => {
    // 사용자가 수동으로 다음 문제로 넘어가고 싶은 경우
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

  const descEntry = gyoanDesc[GYOAN_TYPE];
  const lessonTitle =
    descEntry?.desc ?? "그림을 보고 이름을 골라보세요.";

  // TODO: 현재는 예시로 커피 이미지를 고정 사용.
  // JSON의 image 필드와 실제 PNG 자원을 매핑하는 유틸을 만들면 교안별 개별 이미지를 사용할 수 있음.
  const lessonData = currentWord
    ? {
        title: lessonTitle,
        image: coffeeImage,
        options: currentWord.data.option,
        correctAnswer: currentWord.data.option[currentWord.data.a_idx],
      }
    : {
        title: lessonTitle,
        image: coffeeImage,
        options: [],
        correctAnswer: "",
      };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="text-gray-600 hover:text-gray-900 font-bold text-lg"
          >
            ← 돌아가기
          </button>
          <div className="h-6 w-px bg-gray-300" />
          <div className="font-bold text-gray-900">
            혼자 훈련하기 - {lessonTitle}
          </div>
        </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-500">
              {currentIndex + 1} / {totalSteps}
            </div>
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-bold"
            >
              {currentIndex + 1 === totalSteps ? "완료" : "다음"}
            </button>
          </div>
      </div>

      {/* 메인 컨텐츠 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 왼쪽: 학습 영역 */}
        <LessonSection
          lessonData={lessonData}
          onAnswerSelect={handleAnswerSelect}
        />

        {/* 오른쪽: 캐릭터 피드백 영역 */}
        <div className="w-[400px] flex flex-col gap-4 p-4 bg-gray-50">
          <CharacterFeedback />
        </div>
      </div>

      {/* 하단: 프로그레스 바 */}
      <div className="w-full h-2 bg-gray-200">
        <div
          className="h-full bg-[#FF9500] transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
}
