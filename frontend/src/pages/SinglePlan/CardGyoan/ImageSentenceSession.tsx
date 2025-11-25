// 이미지 보고 문장 말하기 세션
import PracticeHeader from "../PracticeHeader";
import PracticeBody from "../PracticeBody";
import { useSinglePlanSession } from "../useSinglePlanSession";

export default function ImageSentenceSession() {
  const { headerProps, bodyProps } = useSinglePlanSession("그림보고문장");

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <PracticeHeader {...headerProps} />
      <PracticeBody {...bodyProps} />
    </div>
  );
}


