import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const guidelines = [
  "Students must complete the registration process to participate in the Hackathon.",
  "All registered students are required to attend the pre-Hackathon skill-up sessions.",
  "Project topics will be assigned to students in the month of March 2026.",
  "Students must complete and submit their assigned projects within 15 days from the date of assignment.",
  "Based on their completed projects, students must prepare a presentation for Hackathon 2026.",
  "The event will conclude with Innovation Sprint 2026, scheduled to be held in the month of April.",
];

const GuidelinesSection = () => {
  return (
    <section id="guidelines" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-primary">Guidelines</span>
          </h2>
          <p className="text-muted-foreground text-lg">Rules and requirements for participation</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {guidelines.map((guideline, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-4 bg-glass rounded-xl p-5 border-glow"
            >
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-foreground/90">{guideline}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuidelinesSection;
