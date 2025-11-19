import { PageShell } from "../../components/CardLayout";
import MetaInfoBar from "./MetaInfoBar";
import ProgressBanner from "./ProgressBanner";
import TrainingRewards from "./TrainingRewards";
import WeeklyStats from "./WeeklyStats";

export default function Home() {
  return (
    <PageShell>
      <MetaInfoBar />
      <ProgressBanner />
      <TrainingRewards />
      <WeeklyStats />
    </PageShell>
  );
}


