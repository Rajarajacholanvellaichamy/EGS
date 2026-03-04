import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";

const prizes = [
  { icon: Trophy, place: "1st Prize", amount: "₹3,000", color: "text-yellow-400", glow: "from-yellow-400/20 to-transparent" },
  { icon: Medal, place: "2nd Prize", amount: "₹2,000", color: "text-gray-300", glow: "from-gray-300/20 to-transparent" },
  { icon: Award, place: "3rd Prize", amount: "₹1,000", color: "text-amber-600", glow: "from-amber-600/20 to-transparent" },
];

const PrizesSection = () => {
  return (
    <section id="prizes" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-primary">Cash Prizes</span>
          </h2>
          <p className="text-muted-foreground text-lg">Compete and win exciting cash prizes</p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
          {prizes.map((prize, i) => (
            <motion.div
              key={prize.place}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`bg-glass rounded-2xl p-8 text-center border-glow flex-1 w-full md:max-w-[260px] ${i === 0 ? "md:scale-110 glow-primary" : ""}`}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-b ${prize.glow} mb-4`}>
                <prize.icon className={`w-8 h-8 ${prize.color}`} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{prize.place}</h3>
              <p className={`text-4xl font-bold font-mono ${prize.color}`}>{prize.amount}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrizesSection;
