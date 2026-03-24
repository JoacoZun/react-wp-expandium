import { motion } from "framer-motion";
import { Code, Palette, Search } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Desarrollo Web",
    description:
      "Sitios web rápidos, modernos y optimizados. Desde landing pages hasta plataformas complejas que convierten visitantes en clientes.",
    features: ["Sitios corporativos", "E-commerce", "Aplicaciones web", "Optimización de rendimiento"],
  },
  {
    icon: Palette,
    title: "Diseño Gráfico",
    description:
      "Identidad visual que comunica. Creamos marcas memorables con diseño estratégico que conecta con tu audiencia.",
    features: ["Branding completo", "Redes sociales", "Material publicitario", "UI/UX Design"],
  },
  {
    icon: Search,
    title: "SEO",
    description:
      "Posicionamiento orgánico que genera resultados. Llevamos tu negocio a las primeras posiciones de Google.",
    features: ["Auditoría SEO", "Estrategia de contenido", "Link building", "SEO técnico"],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15 },
  }),
};

const ServicesSection = () => {
  return (
    <section id="servicios" className="py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-3 block">
            Servicios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Todo lo que necesitas para{" "}
            <span className="text-gradient">crecer</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Tres pilares estratégicos diseñados para impulsar tu marca al
            siguiente nivel.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="group relative bg-gradient-card border border-border rounded-2xl p-8 transition-all hover:border-primary/30 hover:shadow-glow"
            >
              <div className="bg-gradient-primary w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <service.icon size={22} className="text-primary-foreground" />
              </div>

              <h3 className="font-display text-xl font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-sm text-secondary-foreground flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
