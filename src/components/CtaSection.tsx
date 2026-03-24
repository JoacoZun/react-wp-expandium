import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CtaSection = () => {
  return (
    <section id="contacto" className="py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative bg-gradient-card border border-border rounded-3xl p-10 sm:p-16 text-center overflow-hidden"
        >
          {/* Glow effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 relative z-10">
            ¿Listo para{" "}
            <span className="text-gradient">expandir</span> tu negocio?
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8 relative z-10">
            Hablemos de cómo podemos llevar tu presencia digital al siguiente
            nivel. La primera consulta es sin costo.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:contacto@expandium.com"
              className="bg-gradient-primary text-primary-foreground px-8 py-3.5 rounded-lg font-medium text-sm inline-flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-glow"
            >
              Contáctanos
              <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
