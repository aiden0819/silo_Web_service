interface QuestionTemplateProps {
  questionText: string; // "그림을 보고 이름을 골라보세요" 같은 질문
  contentType: "image" | "sentence"; // 이미지 또는 문장 타입
  contentData: string; // 이미지 URL 또는 문장 텍스트
  options: string[]; // 선택지 배열 ["접시", "컵", "숟가락"]
  onAnswerSelect: (answer: string) => void; // 선택 핸들러
}

export default function QuestionTemplate({
  questionText,
  contentType,
  contentData,
  options,
  onAnswerSelect,
}: QuestionTemplateProps) {
  return (
    <div className="flex flex-col items-center w-full max-w-[900px] mx-auto py-10 px-5">
      {/* 질문 텍스트 */}
      <div className="flex items-center gap-3 mb-12">
        <div className="text-[32px] bg-blue-600 w-14 h-14 flex items-center justify-center rounded-xl shadow-[0_2px_8px_rgba(37,99,235,0.3)]">
          🔊
        </div>
        <h2 className="text-[28px] font-bold text-[#111] m-0">
          {questionText}
        </h2>
      </div>

      {/* 콘텐츠 영역 (이미지 또는 문장) */}
      <div className="w-full mb-14 flex justify-center">
        {contentType === "image" ? (
          <div className="w-[480px] h-[480px] bg-gradient-to-br from-sky-300 to-blue-300 rounded-3xl flex items-center justify-center p-8 shadow-[0_8px_24px_rgba(0,0,0,0.1)]">
            <img
              src={contentData}
              alt="문제 이미지"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        ) : (
          <div className="w-full py-12 px-8 bg-white border-2 border-gray-200 rounded-2xl flex items-center justify-center">
            <p className="text-[32px] font-bold text-[#111] text-center m-0 leading-[1.6]">
              {contentData}
            </p>
          </div>
        )}
      </div>

      {/* 선택지 버튼들 */}
      <div className="flex gap-5 w-full justify-center flex-wrap">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswerSelect(option)}
            className="min-w-[160px] px-10 py-5 text-2xl font-bold text-[#111] bg-blue-100 border-[3px] border-blue-600 rounded-2xl cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(37,99,235,0.2)]"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
