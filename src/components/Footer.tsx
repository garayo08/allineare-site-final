import { Link } from "react-router-dom";
import { MapPin, Phone, Instagram } from "lucide-react";
const Footer = () => {
  return <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <span className="font-display text-2xl font-bold">Allineare</span>
              <span className="font-display text-lg text-primary-foreground/70 ml-2">
                Odontologia
              </span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Cuidando do seu sorriso com tecnologia, carinho e profissionalismo. 
              Sua confiança é nossa maior conquista.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Links Rápidos</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Início
              </Link>
              <Link to="/trabalhos" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Nossos Trabalhos
              </Link>
              <Link to="/sobre" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Sobre Nós
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Tratamentos</h4>
            <nav className="flex flex-col gap-2">
              <span className="text-primary-foreground/70 text-sm">Alinhadores Invisíveis</span>
              <span className="text-primary-foreground/70 text-sm">Ortodontia</span>
              <span className="text-primary-foreground/70 text-sm">Estética Dental</span>
              <span className="text-primary-foreground/70 text-sm">Clareamento</span>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Contato</h4>
            <div className="space-y-3">
              <a href="https://maps.app.goo.gl/Kdp2RZ6SRByYzoyq9" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>R. José Versolato, 111 – sala 822 – Torre B, São Bernardo do Campo – SP</span>
              </a>
              <a href="tel:+55 11 91314-1314" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                <Phone className="w-4 h-4" />
                <span>(11) 91314-1314</span>
              </a>
              <a href="mailto:contato@allineare.com.br" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                
                
              </a>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-4 pt-2">
              <a href="https://www.instagram.com/allineareodonto/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © 2025 Allineare Odontologia. Todos os direitos reservados.
          </p>
          <p className="text-primary-foreground/50 text-sm">
            CRO-SP: 00000
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;