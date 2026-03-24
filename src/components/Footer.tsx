const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-display text-lg font-bold text-gradient">
              Expandium
            </span>
            <p className="text-muted-foreground text-sm mt-1">
              Marketing digital que impulsa resultados.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#inicio" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Inicio
            </a>
            <a href="#servicios" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Servicios
            </a>
            <a href="#nosotros" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contacto
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Expandium. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
