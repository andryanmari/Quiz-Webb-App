import { useState, useMemo } from "react";
import { CheckCircle2, XCircle, ArrowRight, Flag } from "lucide-react";
import type { QuizQuestion } from "~/features/schema"; 
import { motion } from "framer-motion";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "~/components/ui/card";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { Label } from "~/components/ui/label";
import { Badge } from "~/components/ui/badge";
import { cn } from "~/lib/utils";

interface QuestionCardProps {
  question: QuizQuestion;
  onNext: (isCorrect: boolean) => void;
  isLast: boolean;
}

export function QuestionCard({ question, onNext, isLast }: QuestionCardProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const { formattedAnswers } = question;

  const currentSelectionIsCorrect = useMemo(() => {
    return formattedAnswers.find(a => a.id === selected)?.isCorrect ?? false;
  }, [selected, formattedAnswers]);

  const handleAction = () => {
    if (!isAnswered) {
      setIsAnswered(true);
    } else {
      onNext(currentSelectionIsCorrect);
      setSelected(null);
      setIsAnswered(false);
    }
  };

  return (
    <Card className="w-full shadow-xl border-2 overflow-hidden bg-card">
      <CardHeader className="space-y-4 pb-4">
        <div className="flex justify-between items-center">
          <Badge variant="outline" className="font-mono px-3 py-1">{question.category}</Badge>
          <Badge 
            variant={question.difficulty === "Hard" ? "destructive" : "secondary"}
            className="capitalize"
          >
            {question.difficulty}
          </Badge>
        </div>
        <CardTitle className="text-xl md:text-2xl font-bold leading-tight">
          {question.question}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <RadioGroup 
          value={selected || ""} 
          onValueChange={setSelected}
          disabled={isAnswered}
          className="grid gap-3"
        >
          {formattedAnswers.map((answer) => {
            const isSelected = selected === answer.id;
            
            return (
              <div key={answer.id}>
                <RadioGroupItem value={answer.id} id={answer.id} className="sr-only" />
                <Label 
                  htmlFor={answer.id} 
                  className={cn(
                    "flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer text-base font-semibold",
                    !isAnswered && "hover:bg-secondary/50 hover:border-primary/50",
                    !isAnswered && isSelected && "border-primary bg-primary/5 ring-1 ring-primary",
                    isAnswered && answer.isCorrect && "border-green-500 bg-green-500/10",
                    isAnswered && isSelected && !answer.isCorrect && "border-destructive bg-destructive/10",
                    isAnswered && !isSelected && "opacity-60 border-muted",
                    isAnswered && "cursor-default"
                  )}
                >
                  <span className="pr-4">{answer.text}</span>
                  {isAnswered && (
                    answer.isCorrect ? 
                      <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" /> : 
                      (isSelected && <XCircle className="h-5 w-5 text-destructive shrink-0" />)
                  )}
                </Label>
              </div>
            );
          })}
        </RadioGroup>

        {isAnswered && question.explanation && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800"
          >
            <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
              <span className="font-bold mr-2">💡 Explanation:</span>
              {question.explanation}
            </p>
          </motion.div>
        )}
      </CardContent>

      <CardFooter className="bg-secondary/5 border-t p-6">
        <Button 
          onClick={handleAction} 
          disabled={!selected}
          size="lg"
          className="w-full sm:w-auto ml-auto font-bold min-w-35"
        >
          {!isAnswered ? "Check Answer" : (isLast ? "Finish Quiz" : "Next Question")}
          {isAnswered && (isLast ? <Flag className="ml-2 h-4 w-4" /> : <ArrowRight className="ml-2 h-4 w-4" />)}
        </Button>
      </CardFooter>
    </Card>
  );
}