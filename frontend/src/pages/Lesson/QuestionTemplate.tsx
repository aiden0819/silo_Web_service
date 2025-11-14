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
    <div className="w-full max-w-[900px] min-h-[540px] max-h-[calc(100vh-300px)] border-2 border-gray-300 rounded-2xl shadow bg-white flex flex-col items-center justify-between py-8 px-8 gap-6">
      {/* 질문 텍스트 */}
      <div className="flex items-center gap-3 w-full">
        <div className="text-[24px] bg-blue-600 w-12 h-12 flex items-center justify-center rounded-xl shadow-[0_2px_8px_rgba(37,99,235,0.3)]">
          🔊
        </div>
        <h2 className="text-[22px] font-bold text-[#111] m-0">
          {questionText}
        </h2>
      </div>

      {/* 콘텐츠 영역 (이미지 또는 문장) */}
      <div className="w-full flex justify-center items-center flex-1">
        {contentType === "image" ? (
          <div className="border-3 border-blue-200 inline-block bg-linear-to-br from-sky-300 to-blue-300 rounded-3xl overflow-hidden">
            <img
              src={contentData}
              alt="문제 이미지"
              className="max-w-[320px] max-h-[320px] object-contain"
            />
          </div>
        ) : (
          <div className="w-full py-12 px-8 bg-white border-2 border-gray-200 rounded flex items-center justify-center">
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
            className="min-w-[160px] px-10 py-3 text-2xl font-bold text-[#111] bg-blue-100 border-[3px] border-blue-600 rounded-2xl cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(37,99,235,0.2)]"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
