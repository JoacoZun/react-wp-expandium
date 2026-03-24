import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="container relative z-10 pt-24 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-gradient-glow border border-border rounded-full px-4 py-1.5 text-xs font-medium text-primary mb-6">
              Agencia de Marketing Digital
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
          >
            Hacemos crecer tu{" "}
            <span className="text-gradient">presencia digital</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed"
          >
            Desarrollo web, diseño gráfico y SEO. Las tres herramientas que tu
            negocio necesita para expandirse en el mundo digital.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contacto"
              className="bg-gradient-primary text-primary-foreground px-8 py-3.5 rounded-lg font-medium text-sm inline-flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-glow"
            >
              Solicitar cotización
              <ArrowRight size={16} />
            </a>
            <a
              href="#servicios"
              className="border border-border bg-card text-foreground px-8 py-3.5 rounded-lg font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors hover:bg-secondary"
            >
              Ver servicios
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
