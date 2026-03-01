import { useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const CATEGORIES = ["Linux", "DevOps", "Code", "SQL"]; // Добавил еще для теста скролла

export default function SetupPage() {
  const [difficulty, setDifficulty] = useState("Medium");
  const [category, setCategory] = useState("DevOps");

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-2xl mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-foreground">Configure Quiz</h1>
        <p className="text-muted-foreground">Choose your challenge settings</p>
      </motion.div>

      <div className="w-full space-y-10">
        {/* DIFFICULTY */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Difficulty</h2>
          <div className="grid grid-cols-3 gap-4">
            {DIFFICULTIES.map((d) => (
              <SelectButton
                key={d}
                label={d}
                isActive={difficulty === d}
                onClick={() => setDifficulty(d)}
              />
            ))}
          </div>
        </section>

        {/* CATEGORIES - В одну линию со скроллом */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Category</h2>
          <div className="flex flex-row gap-4 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
            {CATEGORIES.map((c) => (
              <div key={c} className="min-w-[120px] flex-shrink-0">
                <SelectButton
                  label={c}
                  isActive={category === c}
                  onClick={() => setCategory(c)}
                />
              </div>
            ))}
          </div>
        </section>

        <motion.div
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className="pt-4"
        >
          <Button 
            asChild
            className="w-full h-16 text-lg font-bold rounded-2xl shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all"
          >
            {/* Исправил параметры: передаем категорию правильно */}
            <Link to={`/quiz?difficulty=${difficulty.toLowerCase()}&category=${category.toLowerCase()}`}>
              <Zap className="mr-2 h-5 w-5 fill-current" />
              Start Challenge
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

function SelectButton({ label, isActive, onClick }: { label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border-2 transition-all duration-300 font-semibold",
        isActive 
          ? "border-primary text-primary shadow-md bg-primary/5" 
          : "border-border text-muted-foreground hover:border-muted-foreground/30 bg-background"
      )}
    >
      {isActive && (
        <motion.div
          layoutId="active-pill"
          className="absolute inset-0 rounded-2xl border-2 border-primary"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      <span className="relative z-10 whitespace-nowrap">{label}</span>
    </button>
  );
}