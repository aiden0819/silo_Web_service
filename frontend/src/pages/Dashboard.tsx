import { PageShell, Row, Card } from "../components/CardLayout";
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

export default function Dashboard() {
  return (
    <PageShell>
      <Row columns="1fr 1fr" gap={16}>
        <Card height={160} className="flex flex-col items-center justify-center">
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            이번 주 목표
          </h3>
          <div className="relative flex items-center justify-center">
            <ResponsiveContainer width={100} height={100}>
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
                  innerRadius={35}
                  outerRadius={48}
                  paddingAngle={0}
                  dataKey="value"
                >
                  <Cell fill="#489EFF" />
                  <Cell fill="#E5E5E5" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-extrabold text-gray-900">25%</span>
            </div>
          </div>
          <p className="text-gray-700 text-center mt-1 text-sm">이번 주 목표의 25%만큼 학습했습니다.</p>
        </Card>
        <Card height={160} className="flex flex-col items-center justify-center">
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            이번 주 훈련 참여도
          </h3>
          <div className="relative flex items-center justify-center">
            <ResponsiveContainer width={100} height={100}>
              <PieChart>
                <Pie
                  data={[
                    { name: "참여", value: 25 },
                    { name: "미참여", value: 75 },
                  ]}
                  cx="50%"
                  cy="50%"
                  startAngle={90}
                  endAngle={-270}
                  innerRadius={35}
                  outerRadius={48}
                  paddingAngle={0}
                  dataKey="value"
                >
                  <Cell fill="#489EFF" />
                  <Cell fill="#E5E5E5" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-extrabold text-gray-900">25점</span>
            </div>
          </div>
          <p className="text-gray-700 text-center mt-1 text-sm">참여도는 훈련 시 입 모양의 움직임으로 산출됩니다.</p>
        </Card>
      </Row>

      <Row>
        <Card height={160}>
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            훈련 피드백
          </h3>
          <p className="leading-relaxed text-gray-700">
          (이 자리에 줄글로 피드백 내용이 들어갈 예정입니다. 예시 텍스트 나올 때까지 로렘입숨으로 대체)
긱눙더라도 줘기모그오아아 흐도러다 뮹좡고픙으로써 구믈겸건바응으로 훙안 섬다라고 고끄처어 그퍼가라 깄헤일이어요. 이으붕이라 궀시도 론살 엉각으로 진몰아. 단익타 바지난 으웅이니까 혼저앞밤으로 째쩝잇누. 암애윱 잴맘구먼을 더흔은 오거미시가, 증이도눌 오둉갈센에 어비가 빙숬저자자뱈세를 헤딜준을. 시군이 덦놉바넴으로써, 젓잘인고 앰이적벨어 일열잪치칸.
올탈힝 으가간덴은가 단신에서 이이는 기기아가. 글구웅타의 히어, 즈고나의 강아뎔지라도 가땉께서.
          </p>
        </Card>
      </Row>

      <Row columns="1fr 1fr" gap={16}>
        <Card height={200} className="flex flex-col items-center justify-center">
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            이번 주 실어증 점수
          </h3>
          <div className="relative flex items-center justify-center">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie
                  data={[
                    { name: "점수", value: 25 },
                    { name: "나머지", value: 75 },
                  ]}
                  cx="50%"
                  cy="50%"
                  startAngle={90}
                  endAngle={-270}
                  innerRadius={42}
                  outerRadius={58}
                  paddingAngle={0}
                  dataKey="value"
                >
                  <Cell fill="#489EFF" />
                  <Cell fill="#E5E5E5" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-extrabold text-gray-900">25점</span>
            </div>
          </div>
          <p className="text-gray-700 text-center mt-2 text-sm">실어증 점수 설명</p>
        </Card>
        <Card height={200} className="flex flex-col items-center justify-center px-4">
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            실어증 점수
          </h3>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart
              data={[
                { name: "1", value: 60 },
                { name: "2", value: 75 },
                { name: "3", value: 70 },
                { name: "4", value: 85 },
                { name: "5", value: 90 },
              ]}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="name" 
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
          <p className="text-gray-700 text-center text-xs mt-1">실어증 점수 설명</p>
        </Card>
      </Row>

      <Row columns="1fr 1fr" gap={16}>
        <Card height={220} className="flex flex-col items-center justify-center px-4">
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            훈련 레벨 - 스스로 말하기
          </h3>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart
              data={[
                { name: "1", value: 55 },
                { name: "2", value: 70 },
                { name: "3", value: 65 },
                { name: "4", value: 85 },
                { name: "5", value: 80 },
              ]}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="name" 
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
          <p className="text-gray-700 text-center text-xs mt-2">스스로 말하기 점수 설명</p>
        </Card>
        <Card height={220} className="flex flex-col items-center justify-center px-4 relative">
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            훈련 레벨 - 알아듣기
          </h3>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart
              data={[
                { name: "1", value: 65 },
                { name: "2", value: 78 },
                { name: "3", value: 72 },
                { name: "4", value: 88 },
                { name: "5", value: 85 },
              ]}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="name" 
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
          <p className="text-gray-700 text-center text-xs mt-2">알아듣기 점수 설명</p>
        </Card>
      </Row>

      <Row columns="1fr 1fr" gap={16}>
        <Card height={220} className="flex flex-col items-center justify-center px-4">
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            훈련 레벨 - 따라 말하기
          </h3>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart
              data={[
                { name: "1", value: 58 },
                { name: "2", value: 68 },
                { name: "3", value: 75 },
                { name: "4", value: 82 },
                { name: "5", value: 88 },
              ]}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="name" 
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
          <p className="text-gray-700 text-center text-xs mt-2">따라 말하기 점수 설명</p>
        </Card>
        <Card height={220} className="flex flex-col items-center justify-center px-4">
          <h3 className="text-[18px] font-extrabold mb-2 text-center">
            훈련 레벨 - 이름 대기
          </h3>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart
              data={[
                { name: "1", value: 62 },
                { name: "2", value: 74 },
                { name: "3", value: 78 },
                { name: "4", value: 86 },
                { name: "5", value: 90 },
              ]}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="name" 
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
          <p className="text-gray-700 text-center text-xs mt-2">이름 대기 점수 설명</p>
        </Card>
      </Row>
    </PageShell>
  );
}


