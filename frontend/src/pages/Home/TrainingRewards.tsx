import { Row, Card } from "../../components/CardLayout";
import boxImg from "../../assets/images/home_image/box.png";
import idleGif from "../../assets/gifs/idle.gif";

export default function TrainingRewards() {
  return (
    <Row columns="1fr 1fr" gap={16}>
      <Card height={260} className="flex flex-col gap-2">
        <h3 className="text-[18px] font-extrabold text-center">
          화상 훈련을 진행하고 보상을 받을 수 있습니다.
        </h3>
        <p className="text-gray-700 text-center">
          보호자와 함께 원격 언어치료를 시작해볼까요?
        </p>
        <div className="flex-1 flex items-center justify-center">
          <img src={boxImg} alt="box" className="w-48 h-48 object-contain" />
        </div>
        <div
          className="self-center mt-2 flex items-center gap-2 rounded-[10px] border-2 px-4 py-2 font-extrabold text-[#FF9500] text-center"
          style={{ backgroundColor: "#FF95001A", borderColor: "#FF9500" }}
        >
          <span className="text-xl leading-none">📞</span>
          <span>보호자와 같이 훈련하러가기</span>
        </div>
      </Card>
      <Card height={260} className="flex items-center justify-center">
        <img src={idleGif} alt="character idle" className="w-56 h-56 object-contain" />
      </Card>
    </Row>
  );
}


