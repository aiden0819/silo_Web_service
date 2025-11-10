import { PageShell, Row, Card } from "../components/HomeCardLayout";

export default function Dashboard() {
  return (
    <PageShell>
      <Row columns="1fr 1fr" gap={16}>
        <Card height={160}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            이번 주 목표
          </h3>
          <div>그래프/진행률 자리</div>
        </Card>
        <Card height={160}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            이번 주 훈련 참여도
          </h3>
          <div>그래프/진행률 자리</div>
        </Card>
      </Row>

      <Row>
        <Card height={160}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            훈련 피드백
          </h3>
          <p style={{ lineHeight: 1.5, color: "#374151" }}>
          (이 자리에 줄글로 피드백 내용이 들어갈 예정입니다. 예시 텍스트 나올 때까지 로렘입숨으로 대체)
긱눙더라도 줘기모그오아아 흐도러다 뮹좡고픙으로써 구믈겸건바응으로 훙안 섬다라고 고끄처어 그퍼가라 깄헤일이어요. 이으붕이라 궀시도 론살 엉각으로 진몰아. 단익타 바지난 으웅이니까 혼저앞밤으로 째쩝잇누. 암애윱 잴맘구먼을 더흔은 오거미시가, 증이도눌 오둉갈센에 어비가 빙숬저자자뱈세를 헤딜준을. 시군이 덦놉바넴으로써, 젓잘인고 앰이적벨어 일열잪치칸.
올탈힝 으가간덴은가 단신에서 이이는 기기아가. 글구웅타의 히어, 즈고나의 강아뎔지라도 가땉께서.
          </p>
        </Card>
      </Row>

      <Row columns="1fr 1fr" gap={16}>
        <Card height={200}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            이번 주 실어증 점수
          </h3>
          <div>도넛/게이지 그래프 자리</div>
        </Card>
        <Card height={200}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            실어증 점수
          </h3>
          <div>막대/라인 그래프 자리</div>
        </Card>
      </Row>

      <Row columns="1fr 1fr" gap={16}>
        <Card height={220}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            훈련 레벨 - 스스로 말하기
          </h3>
          <div>막대 그래프 자리</div>
        </Card>
        <Card height={220}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            훈련 레벨 - 알아듣기
          </h3>
          <div>막대 그래프 자리</div>
        </Card>
      </Row>

      <Row columns="1fr 1fr" gap={16}>
        <Card height={220}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            훈련 레벨 - 따라 말하기
          </h3>
          <div>막대 그래프 자리</div>
        </Card>
        <Card height={220}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
            훈련 레벨 - 이름 대기
          </h3>
          <div>막대 그래프 자리</div>
        </Card>
      </Row>
    </PageShell>
  );
}


