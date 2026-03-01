import { QuizApiResponseSchema, type QuizQuestion } from "../features/schema";

const API_URL = "https://quizapi.io/api/v1/questions";

interface GetQuestionsParams {
  category?: string;
  difficulty?: string;
  limit?: number | string;
}

export async function getQuestions({
  category,
  difficulty,
  limit = 10,
}: GetQuestionsParams): Promise<QuizQuestion[]> {
  const apiKey = process.env.QUIZ_API_KEY;

  if (!apiKey) {
    throw new Error("Critical: QUIZ_API_KEY is not defined");
  }

  const url = new URL(API_URL);
  url.searchParams.set("apiKey", apiKey);
  if (category) url.searchParams.set("category", category);
  if (difficulty) url.searchParams.set("difficulty", difficulty);
  url.searchParams.set("limit", String(limit));

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000); // 5 секунд и хватит

  try {
    const response = await fetch(url.toString(), { signal: controller.signal });
    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`QuizAPI responded with ${response.status}`);
    }

    const data = await response.json();
    
    const result = QuizApiResponseSchema.safeParse(data);
    
    if (!result.success) {
      console.error("Zod Schema Mismatch:", result.error.flatten());
      throw new Error("Data corruption from QuizAPI");
    }

    return result.data;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw new Error("QuizAPI request timed out");
    }
    throw error;
  }
}