// 이미지 보고 문장 말하기 세션
import { useEffect, useState } from "react";
import PracticeHeader from "../PracticeHeader";
import PracticeBody from "../PracticeBody";
import { useSinglePlanSession } from "../hooks/useSinglePlanSession";

export default function ImageSentenceSession() {
  const { headerProps, bodyProps, helpers } =
    useSinglePlanSession("그림보고문장");

  const { playDescAudio } = helpers;
  const [hasPlayedDesc, setHasPlayedDesc] = useState(false);

  // 처음 진입 시 한 번만 안내 음성 재생
  useEffect(() => {
    if (!hasPlayedDesc) {
      setHasPlayedDesc(true);
      playDescAudio();
    }
  }, [hasPlayedDesc, playDescAudio]);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <PracticeHeader {...headerProps} />
      <PracticeBody {...bodyProps} />
    </div>
  );
}


