import { motion } from "framer-motion";
import { Code, Layers, Users, Trophy } from "lucide-react";

const highlights = [
  { icon: Code, label: "Full Stack", desc: "End-to-end development skills" },
  { icon: Layers, label: "4 Workshops", desc: "Pre-hackathon skill-up sessions" },
  { icon: Users, label: "Team Based", desc: "Collaborative sprint format" },
  { icon: Trophy, label: "Cash Prizes", desc: "₹6,000 total prize pool" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient-primary">Innovation Sprint</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            The Innovation Sprint 2026 (Full Stack Development) is a professionally structured, 
            innovation-driven initiative designed to equip students with comprehensive, 
            industry-relevant skills in end-to-end software application development. 
            The hackathon serves as a dynamic platform where participants move beyond 
            theoretical concepts and engage in the complete software development lifecycle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-glass rounded-2xl p-6 text-center border-glow hover:glow-primary transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-4">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-1">{item.label}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-glass rounded-2xl p-8 border-glow max-w-4xl mx-auto"
        >
          <p className="text-muted-foreground leading-relaxed mb-4">
            With a strong emphasis on Full Stack technologies, the event enables students to 
            conceptualize, build, and deploy scalable web and mobile applications using modern 
            front-end frameworks, robust back-end architectures, efficient database systems, 
            and secure cloud-based platforms.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Beyond technical skills, the event significantly strengthens collaboration, 
            communication, and project management abilities, as students work in teams to 
            brainstorm ideas, divide responsibilities, resolve challenges, and deliver 
            functional solutions within a limited timeframe — mirroring real industry workflows.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
