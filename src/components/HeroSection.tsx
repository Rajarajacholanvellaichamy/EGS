import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

const calculateTimeLeft = () => {
  const target = new Date("2026-04-01T09:00:00");
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const CountdownUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="bg-glass glow-primary rounded-xl px-4 py-3 min-w-[72px] text-center">
      <span className="text-3xl md:text-5xl font-bold text-primary font-mono">
        {String(value).padStart(2, "0")}
      </span>
    </div>
    <span className="text-xs mt-2 text-muted-foreground uppercase tracking-widest">{label}</span>
  </div>
);

const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero grid-pattern overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 text-center relative z-10 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-glass rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">EGS Pillay Engineering College, Nagapattinam</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight">
            <span className="text-gradient-primary">Innovation</span>{" "}
            <span className="text-foreground">Sprint</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-muted-foreground mb-2">
            Academic Student Summit Conference 2026
          </h2>
          <p className="text-lg text-muted-foreground mb-4">
            Full Stack Development Hackathon
          </p>
          <p className="text-sm text-muted-foreground mb-10">
            Organized by Department of Master of Computer Applications
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center justify-center gap-4 md:gap-6 mb-12"
        >
          <CountdownUnit value={timeLeft.days} label="Days" />
          <span className="text-3xl text-primary font-bold mt-[-20px]">:</span>
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <span className="text-3xl text-primary font-bold mt-[-20px]">:</span>
          <CountdownUnit value={timeLeft.minutes} label="Mins" />
          <span className="text-3xl text-primary font-bold mt-[-20px]">:</span>
          <CountdownUnit value={timeLeft.seconds} label="Secs" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="https://forms.gle/V5Eo3FZbzrZtASEY6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-all glow-primary"
          >
            Register Now <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 bg-glass text-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:border-primary/50 transition-all border-glow"
          >
            Learn More
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>April 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Online + On-campus</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
