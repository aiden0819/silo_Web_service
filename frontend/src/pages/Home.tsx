import {
  PageShell,
  Row,
  Card,
  MetaBar,
} from "../components/CardLayout";
import coinImg from "../assets/images/home_image/coin.png";
import jewelImg from "../assets/images/home_image/jewel.png";
import badgeImg from "../assets/images/home_image/badge.png";
import whiteStar from "../assets/images/home_image/star_circle.png";
import ColorStar from "../assets/images/home_image/cstar_circle.png";
import boxImg from "../assets/images/home_image/box.png";
import idleGif from "../assets/gifs/idle.gif";
import { MainButton } from "../components/Buttons";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  return (
    <PageShell>
      {/* Meta bar: layout with left week title and right counters */}
      <MetaBar
        left={
          <div className="flex items-center gap-3">
            <span
              className="px-3 py-1 rounded-full text-sm font-extrabold"
              style={{ background: "#FF950040" }}
            >
              1주차
            </span>
            <h2 className="text-sm md:text-base font-extrabold text-gray-900 whitespace-nowrap">
              일상에서 볼 수 있는 사물들
            </h2>
          </div>
        }
        right={
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1">
              <img src={coinImg} alt="coin" className="w-5 h-5 object-contain" />
              <span className="text-sm font-extrabold text-gray-900">1000</span>
            </div>
            <div className="flex items-center gap-1">
              <img src={jewelImg} alt="jewel" className="w-5 h-5 object-contain" />
              <span className="text-sm font-extrabold text-gray-900">1000</span>
            </div>
            <div className="flex items-center gap-1">
              <img src={badgeImg} alt="badge" className="w-5 h-5 object-contain" />
              <span className="text-sm font-extrabold text-gray-900">3</span>
            </div>
          </div>
        }
      />
      {/* Row 1: top banner/progress - gradient background with icons */}
      <Row>
        <Card height={180} className="p-0 overflow-hidden">
          <div
            className="relative h-full w-full rounded-xl"
            style={{
              background:
                "linear-gradient(180deg, #489EFF 0%, #C4E0FF 60%, #5FC739 100%)",
            }}
          >
            {/* Start button below the first star (uses shared MainButton) */}
            <div className="absolute bottom-2.5 left-8 md:left-14">
              <MainButton
                className="h-[40px] px-3 rounded-xl text-sm text-white hover:translate-y-[3px]"
                style={{ backgroundColor: "#0077FF", boxShadow: "0 6px 0 #2b6ad4" }}
              >
                시작하기
              </MainButton>
            </div>

            {/* Stars laid out across the banner using the merged star_circle asset */}
            <div className="absolute inset-x-0 bottom-9 flex items-center justify-between px-12">
              <img src={ColorStar} alt="star" className="w-[120px] h-[120px] object-contain" />
              <img src={whiteStar} alt="star" className="w-[120px] h-[120px] object-contain" />
              <img src={whiteStar} alt="star" className="w-[120px] h-[120px] object-contain" />
              <img src={whiteStar} alt="star" className="w-[120px] h-[120px] object-contain" />
              <img src={whiteStar} alt="star" className="w-[120px] h-[120px] object-contain" />
              <img src={badgeImg} alt="badge" className="w-[107px] h-[107px] object-contain" />
            </div>
          </div>
        </Card>
      </Row>

      {/* Row 2: two-up cards (left: box, right: idle gif) */}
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

      {/* Row 3: triple cards */}
      <Row columns="1fr 1fr 1fr" gap={16}>
        <Card height={220} className="flex flex-col items-center justify-center">
          <h3 className="text-xl font-extrabold mb-3 text-center">이번 주 목표</h3>
          <div className="relative flex items-center justify-center">
            <ResponsiveContainer width={150} height={150}>
              <PieChart>
                <Pie
                  data={[
                    { name: "완료", value: 25 },
                    { name: "미완료", value: 75 },
                  ]}
                  cx="50%"
                  cy="50%"
                  startAngle={90}
                  endAngle={-270}
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={0}
                  dataKey="value"
                >
                  <Cell fill="#489EFF" />
                  <Cell fill="#E5E5E5" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-extrabold text-gray-900">25%</span>
            </div>
          </div>
          <p className="text-gray-700 text-center mt-2 text-sm">이번 주 목표의 25%만큼 학습했습니다.</p>
        </Card>
        <Card height={220} className="flex flex-col items-center justify-center px-4">
          <h3 className="text-xl font-extrabold mb-3 text-center">훈련 참여도</h3>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart
              data={[
                { day: "4/1", value: 75 },
                { day: "4/2", value: 85 },
                { day: "4/3", value: 65 },
                { day: "4/4", value: 90 },
                { day: "4/5", value: 80 },
              ]}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="day" 
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
              />
              <Bar 
                dataKey="value" 
                fill="#489EFF" 
                radius={[8, 8, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-gray-700 text-center text-xs mt-1">
            참여도는 훈련 시 입 모양의 움직임으로 산출됩니다.
          </p>
        </Card>
        <Card height={220} className="flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <h3 className="text-xl font-extrabold">상점</h3>
            <img
              src={coinImg}
              alt="white coin"
              className="w-24 h-24 object-contain"
            />
            <p className="text-gray-700">훈련으로 얻은 코인을 사용해볼까요?</p>
          </div>
        </Card>
      </Row>
    </PageShell>
  );
}
