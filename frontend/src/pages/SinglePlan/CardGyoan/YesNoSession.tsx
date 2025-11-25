// 예/아니오 고르기 세션
import PracticeHeader from "../PracticeHeader";
import PracticeBody from "../PracticeBody";
import { useSinglePlanSession } from "../useSinglePlanSession";

export default function YesNoSession() {
  const { headerProps, bodyProps } = useSinglePlanSession("예아니오");

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <PracticeHeader {...headerProps} />
      <PracticeBody {...bodyProps} />
    </div>
  );
}


