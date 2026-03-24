import { motion } from "framer-motion";
import { Zap, Target, TrendingUp, Users } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Resultados rápidos",
    description: "Estrategias enfocadas en generar impacto desde el primer mes.",
  },
  {
    icon: Target,
    title: "Enfoque personalizado",
    description: "Cada negocio es único. Diseñamos soluciones a la medida de tus objetivos.",
  },
  {
    icon: TrendingUp,
    title: "Crecimiento medible",
    description: "Reportes claros y métricas reales para que veas tu progreso.",
  },
  {
    icon: Users,
    title: "Equipo dedicado",
    description: "Profesionales especializados comprometidos con el éxito de tu proyecto.",
  },
];

const WhyUsSection = () => {
  return (
    <section id="nosotros" className="py-24 sm:py-32 bg-gradient-glow">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-3 block">
            ¿Por qué Expandium?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Tu socio en{" "}
            <span className="text-gradient">crecimiento digital</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            No somos solo una agencia. Somos el equipo que tu negocio necesita
            para expandirse.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="mx-auto w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-5">
                <reason.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
