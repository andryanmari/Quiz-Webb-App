import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Link } from "react-router";

export default function WelcomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex max-w-110 flex-col items-center text-center space-y-6"
      >
       

        <p className="text-xl leading-relaxed text-[#64748b]">
          Test your knowledge with our curated set of challenges.
        </p>

        <Button 
          size="lg" 
          className=" cursor-pointer group mt-4 h-16 rounded-2xl bg-[#0f172a] px-12 text-lg font-semibold text-white transition-all hover:bg-[#1e293b] active:scale-95"
        >
          
        <Link to='/settings'> Get Started</Link> 
          <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </motion.div>
    </div>
  );
}