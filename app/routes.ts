import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route('settings', 'routes/settings.tsx'),
    route('quiz', 'routes/quiz.tsx'),
    route('results', 'routes/results.tsx'),
] satisfies RouteConfig;


import type { MetaFunction } from "@remix-run/node";

export const meta: MetaFunction = () => {
  return [
    { title: "My Quiz App | Senior Level" }, // Вот здесь меняется текст во вкладке
    { name: "description", content: "Welcome to the best quiz app!" },
  ];
};