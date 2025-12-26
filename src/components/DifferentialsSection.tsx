import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Users, Microscope, Shield } from "lucide-react";

const differentials = [
  {
    icon: Heart,
    title: "Atendimento Humanizado",
    description:
      "Cada paciente é único. Oferecemos atenção individualizada, escutando suas necessidades e respeitando seu tempo.",
  },
  {
    icon: Users,
    title: "Profissionais Qualificados",
    description:
      "Nossa equipe é formada por especialistas com formação continuada e experiência comprovada em diversas áreas da odontologia.",
  },
  {
    icon: Microscope,
    title: "Tecnologia em Alinhadores",
    description:
      "Trabalhamos com as mais modernas técnicas de alinhadores invisíveis, proporcionando conforto e resultados precisos.",
  },
  {
    icon: Shield,
    title: "Ambiente Moderno e Seguro",
    description:
      "Estrutura completa com equipamentos de última geração e rigorosos protocolos de biossegurança para sua tranquilidade.",
  },
];

const DifferentialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-secondary" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Por que nos escolher
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Nossos Diferenciais
          </h2>
          <p className="text-muted-foreground">
            Combinamos experiência, tecnologia e cuidado para oferecer a melhor 
            experiência em tratamentos odontológicos.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-8 shadow-soft hover:shadow-card transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
