import ChartClics from "./ChartClics";
import MostVisitedPieChart from "./MostVisitedPieChart";
import UserInteractionsBarChart from "./UserInteractionsBarChart";
import InteractionTypesDoughnutChart from "./InteractionTypesDoughnutChart";

export default function StatsSection({
  clickStats,
  mostVisited,
  userInteractionsData,
  interactionTypesSummary,
}) {
  return (
    <div className="stats-section">
      <div className="stats-card">
        <ChartClics data={clickStats} />
      </div>
      <div className="stats-card">
        <UserInteractionsBarChart data={userInteractionsData} />
      </div>
      <div className="stats-cardd">
        <MostVisitedPieChart data={mostVisited} />
      </div>

      <div className="stats-cardd">
        <InteractionTypesDoughnutChart data={interactionTypesSummary} />
      </div>
    
    </div>
  );
}
