import { PageShell, Row, Card, PairEqual, MetaBar } from "../components/HomeCardLayout";

export default function Home() {
  return (
    <PageShell>
      {/* Meta bar: layout only */}
      <MetaBar />
      {/* Row 1: top banner/progress */}
      <Row>
        <Card height={160} />
      </Row>

      {/* Row 2: two-up cards (content + character) */}
      <PairEqual leftHeight={260} rightHeight={260} />

      {/* Row 3: triple cards */}
      <Row columns="1fr 1fr 1fr" gap={16}>
        <Card height={220} />
        <Card height={220} />
        <Card height={220} />
      </Row>
    </PageShell>
  );
}


