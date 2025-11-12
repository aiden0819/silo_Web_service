import greetGif from "/greet1.gif";
import { useNavigate } from "react-router-dom";
import { MainButton } from "../../components/Buttons";
import LogoText from "../../assets/Logo_text.svg";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <section className="flex justify-center items-center w-full h-full mx-auto min-h-screen gap-5">
      <div className="flex justify-center">
        <img
          src={greetGif}
          alt="캐릭터"
          className="w-80 h-auto object-contain"
        />
      </div>
      <div>
        <h1 className="text-2xl font-black leading-tight my-1.5 whitespace-nowrap flex items-center gap-1">
          어려운 언어 치료,{" "}
          <img src={LogoText} alt="하루말한걸음" className="h-7 inline-block" />
          과 함께라면 쉬워집니다.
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
        <MainButton onClick={() => navigate("/signup")} className="mt-5">
          시작하기
        </MainButton>
      </div>
    </section>
  );
}
