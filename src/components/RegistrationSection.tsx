import { motion } from "framer-motion";
import { ArrowRight, IndianRupee, Calendar, Award } from "lucide-react";

const RegistrationSection = () => {
  return (
    <section id="register" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-glass rounded-3xl p-10 md:p-14 text-center border-glow glow-primary"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-primary">Register Now</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            All Final Year UG Students can register
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="bg-secondary/50 rounded-xl p-4">
              <IndianRupee className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Registration Fee</p>
              <p className="text-xl font-bold font-mono">₹100/-</p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4">
              <Calendar className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Last Date</p>
              <p className="text-xl font-bold font-mono">18/02/2026</p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4">
              <Award className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Certificate</p>
              <p className="text-xl font-bold">E-Certificate</p>
            </div>
          </div>

          <a
            href="https://forms.gle/V5Eo3FZbzrZtASEY6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-all"
          >
            Register via Google Form <ArrowRight className="w-5 h-5" />
          </a>

          <p className="text-sm text-muted-foreground mt-6">
            Note: All Participants may get E-Certificate
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default RegistrationSection;
