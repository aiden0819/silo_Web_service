import type { GyoanType, GyoanWords } from "../../components/GyoanMap/types";

// 교안별 gyoan_word JSON 매핑
import 그림보고이름Json from "../../assets/lecture/texts/gyoan_word/그림보고이름.json";
import 문장빈칸Json from "../../assets/lecture/texts/gyoan_word/문장빈칸.json";
import 예아니오Json from "../../assets/lecture/texts/gyoan_word/예아니오.json";
import 그림보고문장Json from "../../assets/lecture/texts/gyoan_word/그림보고문장.json";
import 발음Json from "../../assets/lecture/texts/gyoan_word/발음.json";

// 교안별 단어/문장 음성 파일 매핑
import 그림보고이름WordAudio from "../../assets/lecture/sounds/그림보고이름.wav";
import 문장빈칸WordAudio from "../../assets/lecture/sounds/문장빈칸.wav";
import 예아니오WordAudio from "../../assets/lecture/sounds/예아니오.wav";
import 발음WordAudio from "../../assets/lecture/sounds/발음.wav";

// 각 교안 타입에 대한 카드/라우팅/리소스 정보
export interface SinglePlanGyoanConfig {
  type: GyoanType;
  /** 혼자하기 카드에 표시되는 제목 */
  title: string;
  /** gyoan_word/*.json 전체 데이터 */
  wordsJson: GyoanWords;
  /** 단어/문장 음성이 들어있는 wav 파일 */
  wordAudioSrc: string;
  /** 이미지가 있는 경우, 이미지 폴더명 (예: '그림보고이름') */
  imageFolder?: string;
}

export const SINGLE_PLAN_GYOAN_CONFIGS: Record<GyoanType, SinglePlanGyoanConfig> = {
  그림보고이름: {
    type: "그림보고이름",
    title: "이미지 보고 이름 말하기",
    wordsJson: 그림보고이름Json as unknown as GyoanWords,
    wordAudioSrc: 그림보고이름WordAudio,
    imageFolder: "그림보고이름",
  },
  문장빈칸: {
    type: "문장빈칸",
    title: "문장 빈칸 채우기",
    wordsJson: 문장빈칸Json as unknown as GyoanWords,
    wordAudioSrc: 문장빈칸WordAudio,
  },
  예아니오: {
    type: "예아니오",
    title: "예/아니오 고르기",
    wordsJson: 예아니오Json as unknown as GyoanWords,
    wordAudioSrc: 예아니오WordAudio,
  },
  그림보고문장: {
    type: "그림보고문장",
    title: "이미지 보고 문장 말하기",
    wordsJson: 그림보고문장Json as unknown as GyoanWords,
    // TODO: 전용 음성 파일(그림보고문장.wav)이 준비되면 해당 파일로 교체
    wordAudioSrc: "",
    imageFolder: "그림보고문장",
  },
  발음: {
    type: "발음",
    title: "단어 발음 표현하기",
    wordsJson: 발음Json as unknown as GyoanWords,
    wordAudioSrc: 발음WordAudio,
  },
};

// 카드 렌더링 및 라우팅에서 사용할 리스트
export const SINGLE_PLAN_GYOAN_LIST: Array<{
  type: GyoanType;
  title: string;
}> = Object.values(SINGLE_PLAN_GYOAN_CONFIGS).map(({ type, title }) => ({
  type,
  title,
}));


