// 단어 발음 표현하기 세션
import PracticeHeader from "../PracticeHeader";
import PracticeBody from "../PracticeBody";
import { useSinglePlanSession } from "../hooks/useSinglePlanSession";

export default function PronunciationSession() {
  const { headerProps, bodyProps } = useSinglePlanSession("발음");

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <PracticeHeader {...headerProps} />
      <PracticeBody {...bodyProps} />
    </div>
  );
}


