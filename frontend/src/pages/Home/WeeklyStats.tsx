import { Row, Card } from "../../components/CardLayout";
import DonutChart from "../../components/Charts/DonutChart";
import SimpleBarChart from "../../components/Charts/SimpleBarChart";
import coinImg from "../../assets/images/home_image/coin.png";

export default function WeeklyStats() {
  return (
    <Row columns="1fr 1fr 1fr" gap={16}>
      <Card height={220} className="flex flex-col items-center justify-center">
        <h3 className="text-xl font-extrabold mb-3 text-center">이번 주 목표</h3>
        <DonutChart
          value={25}
          centerText="25%"
          width={150}
          height={150}
          innerRadius={50}
          outerRadius={70}
        />
        <p className="text-gray-700 text-center mt-2 text-sm">
          이번 주 목표의 25%만큼 학습했습니다.
        </p>
      </Card>
      <Card height={220} className="flex flex-col items-center justify-center px-4">
        <h3 className="text-xl font-extrabold mb-3 text-center">훈련 참여도</h3>
        <SimpleBarChart
          data={[
            { name: "4/1", value: 75 },
            { name: "4/2", value: 85 },
            { name: "4/3", value: 65 },
            { name: "4/4", value: 90 },
            { name: "4/5", value: 80 },
          ]}
          height={120}
        />
        <p className="text-gray-700 text-center text-xs mt-1">
          참여도는 훈련 시 입 모양의 움직임으로 산출됩니다.
        </p>
      </Card>
      <Card height={220} className="flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <h3 className="text-xl font-extrabold">상점</h3>
          <img src={coinImg} alt="white coin" className="w-24 h-24 object-contain" />
          <p className="text-gray-700">훈련으로 얻은 코인을 사용해볼까요?</p>
        </div>
      </Card>
    </Row>
  );
}


