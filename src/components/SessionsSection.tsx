import { motion } from "framer-motion";
import { Calendar, User, Monitor } from "lucide-react";

const sessions = [
  {
    no: 1,
    title: "Frontend Fundamentals",
    date: "28.02.2026",
    mode: "Online",
    topics: ["HTML5 Semantic elements", "Forms validation CSS3", "Flexbox & Grid Responsive design", "Tailwind CSS Utility-first styling", "UI components & Layouts"],
    speaker: "Ms. R. Jayavarshini",
    designation: "II MCA, EGSPEC",
  },
  {
    no: 2,
    title: "React.js Frontend Development",
    date: "07.03.2026",
    mode: "Online",
    topics: ["JavaScript (ES6+) Variables, Functions", "Arrow functions, Promises, Async/Await", "Introduction to React", "Functional Components, Props, State", "Event Handling, Hooks (useState, useEffect)"],
    speaker: "Ms. K. Gayathri",
    designation: "II MCA, EGSPEC",
  },
  {
    no: 3,
    title: "Backend with Node.js",
    date: "14.03.2026",
    mode: "Online",
    topics: ["Node.js Fundamentals & Event Loop", "NPM packages & Filesystem", "Express.js REST API creation", "Routing & Middleware", "JWT Authentication & Security"],
    speaker: "Ms. B. Subasri",
    designation: "II MCA, EGSPEC & Intern HALLEYX",
  },
  {
    no: 4,
    title: "Database Integration",
    date: "21.03.2026",
    mode: "Online",
    topics: ["Database Basics — MongoDB / MySQL", "Schema relationships", "Backend + DB CRUD operations", "Mongoose / Sequelize ORM"],
    speaker: "Ms. K. Kaneeswari",
    designation: "II MCA, EGSPEC",
  },
];

const SessionsSection = () => {
  return (
    <section id="sessions" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Pre-Hackathon <span className="text-gradient-primary">Skill-up Sessions</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Four intensive online workshops to prepare you for the hackathon
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {sessions.map((session, i) => (
            <motion.div
              key={session.no}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-glass rounded-2xl p-6 border-glow hover:glow-primary transition-all duration-300 group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary font-bold font-mono text-xl shrink-0">
                  {session.no}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {session.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {session.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Monitor className="w-3.5 h-3.5" /> {session.mode}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {session.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs bg-secondary px-3 py-1 rounded-full text-secondary-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm border-t border-border/50 pt-4">
                <User className="w-4 h-4 text-accent" />
                <span className="font-medium">{session.speaker}</span>
                <span className="text-muted-foreground">— {session.designation}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SessionsSection;
