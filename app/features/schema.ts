import { z } from "zod";

const stringToBoolean = z.preprocess(
  (val) => val === "true" || val === true, 
  z.boolean()
);

const RawAnswersSchema = z.object({
  answer_a: z.string().nullable(),
  answer_b: z.string().nullable(),
  answer_c: z.string().nullable(),
  answer_d: z.string().nullable(),
  answer_e: z.string().nullable(),
  answer_f: z.string().nullable(),
});

const RawCorrectAnswersSchema = z.object({
  answer_a_correct: stringToBoolean,
  answer_b_correct: stringToBoolean,
  answer_c_correct: stringToBoolean,
  answer_d_correct: stringToBoolean,
  answer_e_correct: stringToBoolean,
  answer_f_correct: stringToBoolean,
});

export const QuizQuestionSchema = z.object({
  id: z.number(),
  question: z.string(),
  description: z.string().nullable(),
  multiple_correct_answers: stringToBoolean,
  explanation: z.string().nullable(),
  category: z.string(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]), 
  answers: RawAnswersSchema,
  correct_answers: RawCorrectAnswersSchema,
}).transform((data) => {
  const formattedAnswers = Object.entries(data.answers)
    .filter(([_, value]) => value !== null) 
    .map(([key, value]) => {
      const letter = key.replace("answer_", ""); 
      const isCorrect = (data.correct_answers as any)[`${key}_correct`] ?? false;
      return {
        id: letter,
        text: value as string,
        isCorrect,
      };
    });

  return {
    ...data,
    formattedAnswers,
  };
});

export const QuizApiResponseSchema = z.array(QuizQuestionSchema);
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;