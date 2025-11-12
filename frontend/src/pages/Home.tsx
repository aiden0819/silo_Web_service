import {
  PageShell,
  Row,
  Card,
  PairEqual,
  MetaBar,
} from "../components/CardLayout";
import coinImg from "../assets/images/home_image/coin.png";
import jewelImg from "../assets/images/home_image/jewel.png";
import badgeImg from "../assets/images/home_image/badge.png";

export default function Home() {
  return (
    <PageShell>
      {/* Meta bar: layout with right counters */}
      <MetaBar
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
