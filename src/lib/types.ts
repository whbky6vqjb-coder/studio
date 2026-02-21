
import { AiCodeAnalysisReportOutput } from "@/ai/flows/ai-code-analysis-report";
import { ActionableRecommendationsOutput } from "@/ai/flows/ai-actionable-recommendations";

export interface RepositoryAnalysis {
  id: string;
  name: string;
  url?: string;
  status: 'pending' | 'analyzing' | 'completed' | 'failed';
  createdAt: string;
  report?: AiCodeAnalysisReportOutput;
  recommendations?: ActionableRecommendationsOutput;
}

export interface UserCredits {
  available: number;
  total: number;
  history: {
    id: string;
    amount: number;
    type: 'purchase' | 'usage';
    date: string;
    description: string;
  }[];
}
