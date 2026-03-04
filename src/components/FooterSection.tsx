import { motion } from "framer-motion";
import { Phone, GraduationCap } from "lucide-react";

const patrons = [
  { title: "Patron — Hon'ble Chairman, EGSPGOI", name: "Smt. Jothimani G.S. Pillay" },
  { title: "Secretary, EGSPGOI", name: "Shri. S. Senthil Kumar" },
  { title: "Joint Secretary, EGSPGOI", name: "Shri. S. Sankar Ganesh" },
  { title: "Advisor, EGSPGOI", name: "Shri. S. Paramesvaran" },
];

const FooterSection = () => {
  return (
    <footer className="py-16 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Patrons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-primary">Patrons</h3>
            <div className="space-y-3">
              {patrons.map((p) => (
                <div key={p.name}>
                  <p className="text-sm text-muted-foreground">{p.title}</p>
                  <p className="font-semibold">{p.name}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Convenor & Coordinators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-4 text-primary">Convenor</h3>
            <div className="mb-6">
              <p className="font-semibold text-lg">Dr. J. Vanitha</p>
              <p className="text-sm text-muted-foreground">Professor & Head/MCA</p>
              <p className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Phone className="w-3.5 h-3.5" /> 9443728519
              </p>
            </div>

            <h3 className="text-lg font-bold mb-4 text-primary">Coordinators</h3>
            <div className="space-y-3">
              <div>
                <p className="font-semibold">Mrs. S. Visalatchy</p>
                <p className="text-sm text-muted-foreground">Assistant Professor / MCA</p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Phone className="w-3.5 h-3.5" /> 9698008348
                </p>
              </div>
              <div>
                <p className="font-semibold">Dr. C. Mallika</p>
                <p className="text-sm text-muted-foreground">Associate Professor / MCA</p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Phone className="w-3.5 h-3.5" /> 9787650176
                </p>
              </div>
            </div>
          </motion.div>

          {/* College Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-bold">EGS Pillay Engineering College</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Nagapattinam, Tamilnadu
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Accredited by NBA Tier-1 (MCA, All UG Programmes)
            </p>
            <p className="text-sm text-muted-foreground">
              Accredited by NAAC With 'A++' Grade
            </p>
            <p className="text-sm text-muted-foreground">
              NIRF 2025 — Top 201-300 Ranking
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              www.egspec.org | 86809 54537 / 99768 88999
            </p>
          </motion.div>
        </div>

        <div className="border-t border-border/50 pt-6 text-center text-sm text-muted-foreground">
          <p>© 2026 Innovation Sprint — Department of MCA, EGS Pillay Engineering College</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
