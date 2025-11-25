// 본문 및 캐릭터 영역 컴포넌트
import type { FC } from "react";
import LessonSection from "../../pages/VideoCall/common/LessonSection";
import CharacterFeedback from "../../pages/VideoCall/patient/CharacterFeedback";

interface LessonData {
  title: string;
  image: string;
  options: string[];
  correctAnswer: string;
}

interface PracticeBodyProps {
  lessonData: LessonData;
  onAnswerSelect: (answer: string) => void;
  characterImage: string;
  progressPercentage: number;
  contentType: "image" | "sentence";
  contentData: string;
}

const PracticeBody: FC<PracticeBodyProps> = ({
  lessonData,
  onAnswerSelect,
  characterImage,
  progressPercentage,
  contentType,
  contentData,
}) => {
  return (
    <>
      {/* 메인 컨텐츠 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 왼쪽: 학습 영역 */}
        <LessonSection
          lessonData={lessonData}
          contentType={contentType}
          contentData={contentData}
          onAnswerSelect={onAnswerSelect}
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
    </>
  );
};

export default PracticeBody;

