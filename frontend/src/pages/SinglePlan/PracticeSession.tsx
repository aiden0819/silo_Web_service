// src/pages/SinglePlan/PracticeSession.tsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import LessonSection from "../../pages/VideoCall/common/LessonSection";
import CharacterFeedback from "../../pages/VideoCall/patient/CharacterFeedback";
import gyoanWordsJson from "../../assets/lecture/texts/gyoan_word/그림보고이름.json";
import gyoanDescJson from "../../assets/lecture/texts/gyoan_data/desc.json";
import descAudioSrc from "../../assets/lecture/sounds/교안설명.wav";
import wordAudioSrc from "../../assets/lecture/sounds/그림보고이름.wav";
import idleGif from "../../assets/gifs/idle.gif";
import greet2Gif from "../../assets/gifs/greet2.gif";
import talkingGif from "../../assets/gifs/talking.gif";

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

// gyoan_word.json에 image 확장자 잘못된 거 수정 (현재는 그림보고이름만 해당)
const imageModules = import.meta.glob(
  "../../assets/lecture/image/그림보고이름/*.png",
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>;

export default function PracticeSession() {
  const navigate = useNavigate();
  // URL 파라미터는 현재 한 종류(그림보고이름)만 사용하므로 활용하지 않는다.
  // const { gyoanType } = useParams<{ gyoanType: string }>();

  // 0 기반 인덱스로 현재 문제 위치 관리
  const [currentIndex, setCurrentIndex] = useState(0);
  const [characterImage, setCharacterImage] = useState<string>(idleGif);

  // 처음 마운트 시 한 번만 랜덤으로 8개 뽑기
  const [quizWords] = useState<WordItem[]>(() => {
    const shuffled = [...gyoanWords.words].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, TOTAL_STEPS);
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wordAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(descAudioSrc);
    wordAudioRef.current = new Audio(wordAudioSrc);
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

  // 현재 단어에 해당하는 발음(그림보고이름.wav 내부 구간) 재생
  const playWordAudio = (word?: WordItem) => {
    const target = word ?? currentWord;
    if (!target || !wordAudioRef.current) return;

    const { start, end } = target.sound;
    const startSec = Number.parseInt(start || "0", 10) / 100;
    const endSec = Number.parseInt(end || "0", 10) / 100;
    const duration = Math.max(endSec - startSec, 0);

    const audio = wordAudioRef.current;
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
      // 정답: 현재 단어 음성 재생, 캐릭터 축하 애니메이션
      setCharacterImage(greet2Gif);
      playWordAudio(currentWord);

      // 단어 음성 길이(또는 최소 1.5초) 이후에 다음 교안으로 이동하고, 다음 교안의 안내 음성을 재생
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

  const descEntry = gyoanDesc[GYOAN_TYPE];
  const lessonTitle =
    descEntry?.desc ?? "그림을 보고 이름을 골라보세요.";

  // JSON의 image 필드를 실제 PNG 자원 경로로 매핑
  const resolveImageSrc = (word?: WordItem): string => {
    if (!word) return "";

    // JSON에는 '*.json'으로 되어 있으므로 확장자를 '.png'로 교체
    const fileName = word.image.replace(/\.json$/i, ".png");

    const entry = Object.entries(imageModules).find(([path]) =>
      path.endsWith(`/${fileName}`)
    );

    return entry ? entry[1] : "";
  };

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
            onClick={handlePrev}
            className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 font-bold"
          >
            이전
          </button>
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
          <CharacterFeedback characterImage={characterImage} />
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
