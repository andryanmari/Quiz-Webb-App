import type { LoaderFunctionArgs } from "react-router";
import { useLoaderData, useNavigate, isRouteErrorResponse, useRouteError } from "react-router";
import { useState, useCallback } from "react";
import { getQuestions } from "~/service/quiz.server";
import { QuestionCard } from "../components/quiz/QuestionCard";
import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Progress } from "~/components/ui/progress"; // Используем shadcn progress

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const params = {
    category: url.searchParams.get("category") || undefined,
    difficulty: url.searchParams.get("difficulty") || undefined,
    limit: "10",
  };

  const questions = await getQuestions(params);
  if (!questions || questions.length === 0) {
    throw new Response("Вопросы не найдены", { status: 404 });
  }
  return { questions };
}

export default function QuizPage() {
  const { questions } = useLoaderData<typeof loader>();
  const navigate = useNavigate();

  const [gameState, setGameState] = useState({
    currentIndex: 0,
    score: 0,
    isFinished: false,
  });

  const handleNext = useCallback((isCorrect: boolean) => {
    setGameState((prev) => {
      const isLast = prev.currentIndex === questions.length - 1;
      return {
        ...prev,
        score: isCorrect ? prev.score + 1 : prev.score,
        currentIndex: isLast ? prev.currentIndex : prev.currentIndex + 1,
        isFinished: isLast,
      };
    });
  }, [questions.length]);

  const resetQuiz = () => setGameState({ currentIndex: 0, score: 0, isFinished: false });

  // Экран завершения
  if (gameState.isFinished) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 animate-in zoom-in-95 duration-300">
        <Card className="border-2 border-primary shadow-xl">
          <CardContent className="pt-10 pb-10 text-center">
            <span className="text-6xl mb-4 block">🏆</span>
            <h2 className="text-3xl font-black mb-2">Quiz Over!</h2>
            <p className="text-muted-foreground mb-6">Your Results:</p>
            <div className="text-5xl font-black text-primary mb-8">
              {gameState.score} <span className="text-2xl text-muted-foreground">/ {questions.length}</span>
            </div>
            <div className="flex flex-col gap-3">
              <Button onClick={resetQuiz} size="lg" className="font-bold">Try Again</Button>
              <Button variant="ghost" onClick={() => navigate("/setup")}>Settings</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = questions[gameState.currentIndex];
  const progressPercent = ((gameState.currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 space-y-8">
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Question</p>
            <h3 className="text-2xl font-bold">{gameState.currentIndex + 1} из {questions.length}</h3>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current Score</p>
            <p className="text-2xl font-bold text-primary">{gameState.score}</p>
          </div>
        </div>
        <Progress value={progressPercent} className="h-3" />
      </div>

      <QuestionCard 
        question={currentQuestion} 
        onNext={handleNext}
        isLast={gameState.currentIndex === questions.length - 1}
      />
    </div>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <h1 className="text-2xl font-bold">Oops</h1>
      <p className="text-muted-foreground">
        {isRouteErrorResponse(error) ? error.data : "Не удалось загрузить вопросы. Проверьте API ключ."}
      </p>
      <Button onClick={() => navigate("/setup")}>Go Back</Button>
    </div>
  );
}