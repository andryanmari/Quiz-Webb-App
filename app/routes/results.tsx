import { Link, useSearchParams } from "react-router";
import { motion } from "framer-motion";
import { RotateCcw, Home } from "lucide-react";
import { Button } from "~/components/ui/button";

export default function ResultsPage() {
  const [searchParams] = useSearchParams();
  const score = parseInt(searchParams.get("score") || "0");
  const total = parseInt(searchParams.get("total") || "0");

  const getFeedback = () => {
    const percentage = (score / total) * 100;
    if (percentage === 100) return "Perfect score! You're a pro.";
    if (percentage >= 70) return "Great job! Almost there.";
    return "Room for improvement.";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md text-center space-y-8"
      >
        <header className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground/70">
            Results
          </h2>
          <div className="flex justify-center items-baseline font-black tracking-tighter">
            <span className="text-8xl text-slate-900 dark:text-white">{score}</span>
            <span className="text-6xl text-slate-300 dark:text-slate-700 mx-1">/</span>
            <span className="text-6xl text-slate-300 dark:text-slate-700">{total}</span>
          </div>
          <p className="text-lg font-medium text-slate-500 dark:text-slate-400">
            {getFeedback()}
          </p>
        </header>

        <div className="flex flex-col gap-3 pt-8">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              asChild
              className="w-full h-14 text-base font-bold rounded-2xl bg-[#0F172A] hover:bg-[#1E293B] text-white shadow-xl transition-all"
            >
              <Link to="/settings">
                <RotateCcw className="mr-2 h-5 w-5" />
                Try Again
              </Link>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              asChild
              variant="outline"
              className="w-full h-14 text-base font-bold rounded-2xl border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all"
            >
              <Link to="/">
                <Home className="mr-2 h-5 w-5 text-slate-500" />
                Back to Home
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}