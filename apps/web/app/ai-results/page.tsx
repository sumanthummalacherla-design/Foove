import AIRecommendations from "./AIRecommendations";

type AIResultsPageProps = { searchParams: Promise<{ craving?: string }> };

export default async function AIResultsPage({ searchParams }: AIResultsPageProps) {
  const { craving = "" } = await searchParams;
  return <AIRecommendations craving={craving} />;
}
