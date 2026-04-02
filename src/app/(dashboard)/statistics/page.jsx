import { getGlobalStatistics } from "@/app/actions/statistics";
import Statistics from "./Statistics";

export default async function Page() {
  const stats = await getGlobalStatistics();

  return <Statistics initialStats={stats} />;
}