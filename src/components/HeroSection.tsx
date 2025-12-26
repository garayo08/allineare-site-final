import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Shield, Heart, Sparkles, Award, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-clinic.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Clínica Allineare - Ambiente moderno e acolhedor"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6 backdrop-blur-sm">
              Allineare Odontologia
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
          >
            Sorrir com confiança{" "}
            <span className="text-primary-light">começa aqui</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-8"
          >
            Atendimento humanizado, tecnologia de ponta em alinhadores invisíveis 
            e uma equipe dedicada ao seu bem-estar. Transforme seu sorriso em um 
            ambiente seguro e acolhedor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
 <a
                href="https://wa.me/5511913141314?text=Ol%C3%A1%2C%20vim%20pelo%20seu%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o"
                    target="_blank"
                rel="noopener noreferrer">
                
            <Button variant="hero" size="xl">
              Agendar Avaliação
                <ArrowRight className="w-5 h-5 ml-2" />
  
            </Button>
            </a>




           <a
                href="/trabalhos"
                 rel="noopener noreferrer">
                
                <Button
                    variant="outline"
                     size="xl"
                    className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                      Conhecer Tratamentos
                     </Button>
                      </a>

          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-6 mt-12"
          >
            {[
              { icon: Heart, label: "Atendimento Humanizado" },
              { icon: Shield, label: "Ambiente Seguro" },
              { icon: Sparkles, label: "Tecnologia Avançada" },
              { icon: Award, label: "Profissionais Qualificados" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-primary-foreground/70"
              >
                <item.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
