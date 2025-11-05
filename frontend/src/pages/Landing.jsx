import greetGif from "/greet1.gif";
import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../components/Buttons";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <section className="max-w-[1120px] mx-auto px-5 pb-72 min-h-screen grid grid-cols-[420px_1fr] items-center gap-6 pt-5">
      <div className="flex justify-center">
        <img
          src={greetGif}
          alt="캐릭터"
          className="w-80 h-auto object-contain"
        />
      </div>
      <div>
        <h1 className="text-[26px] font-black leading-tight my-1.5 whitespace-nowrap">
          어려운 언어 치료, <span className="brand">실어시러</span>와 함께라면
          쉬워집니다.
        </h1>

        <p className="text-sm text-gray-500 mb-3.5">
          교안 제작, 학습 관리 등 언어치료의 번거로움을 해소해드립니다.
        </p>

        <ul className="m-0 pl-5 list-disc list-outside grid gap-1.5 text-gray-400 text-sm">
          <li>직관적인 화상통화 UI</li>
          <li>AI 교안 생성</li>
          <li>쉬운 복습 시스템</li>
          <li>대시보드를 통한 학습 진척도 확인</li>
        </ul>
        <PrimaryButton onClick={() => navigate("/signup")} className="mt-5">
          시작하기
        </PrimaryButton>
      </div>
    </section>
  );
}
