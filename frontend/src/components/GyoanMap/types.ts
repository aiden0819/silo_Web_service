// 공통 교안(JSON) 구조 정의

// 단어/문장에 대한 음성 구간 정보
export interface WordSound {
  start: string;
  end: string;
}

// 단어/문장 문제의 정답/보기 데이터
export interface WordData {
  word: string;
  option: string[];
  a_idx: number;
}

// 교안의 개별 항목 (단어/문장 등)
export interface WordItem {
  word: string;
  image: string;
  sound: WordSound;
  data: WordData;
}

// gyoan_word/*.json 공통 구조
export interface GyoanWords {
  base_path: {
    img: string;
    sound: string;
  };
  words: WordItem[];
}

// gyoan_data/desc.json 공통 구조
export interface DescEntry {
  desc: string;
  sound: {
    start: string;
    end: string;
  };
}

export type DescJson = Record<string, DescEntry>;

// 혼자하기에서 사용할 교안 타입들
export type GyoanType =
  | "그림보고이름"
  | "문장빈칸"
  | "예아니오"
  | "그림보고문장"
  | "발음";



