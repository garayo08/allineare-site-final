import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Award, Users, Target } from "lucide-react";
import dentist1 from "@/assets/dentist-1.jpg";
import dentist2 from "@/assets/dentist-2.jpg";
import dentist3 from "@/assets/dentist-3.jpg";
import dentist4 from "@/assets/dentist-4.jpg";
import dentist5 from "@/assets/dentist-5.jpg";
import dentist6 from "@/assets/dentist-6.jpg";
import dentist7 from "@/assets/dentist-7.jpg";
import dentist8 from "@/assets/dentist-8.jpg";
import heroClinic from "@/assets/hero-clinic.jpg";

const values = [
  {
    icon: Heart,
    title: "Cuidado com o Paciente",
    description: "Cada pessoa que nos procura recebe atenção individualizada e tratamento personalizado.",
  },
  {
    icon: Target,
    title: "Atenção aos Detalhes",
    description: "Buscamos a excelência em cada procedimento, garantindo resultados precisos e naturais.",
  },
  {
    icon: Users,
    title: "Relação de Confiança",
    description: "Construímos vínculos duradouros baseados em transparência e respeito mútuo.",
  },
  {
    icon: Award,
    title: "Excelência Profissional",
    description: "Equipe em constante atualização, trazendo o melhor da odontologia moderna.",
  },
];

const team = [
  {
    name: "Dra. Renata Vela",
    role: "Proprietária da Clínica & Cirurgiã Dentista",
    image: dentist1,
    description: "Especialista em ortodontia com foco em alinhadores invisíveis SouSmileDoctor & Invisalign.",
  },
  {
    name: "Dra. Leise Fanelli",
    role: "Cirurgiã dentista",
    image: dentist2,
    description: "Especialista em harmonização do sorriso e procedimentos estéticos. Dedica-se a realçar a beleza natural de cada paciente.",
  },
  {
    name: "Dra. Ingridy Brito",
    role: "Cirurgiã Dentista, Clínica Geral",
    image: dentist3,
    description: "Especialista em ortodontia com foco em alinhadores invisíveis. Utiliza tecnologia digital para tratamentos discretos, confortáveis e precisos.",
  },
  {
    name: "Dra. Gabrielli da Silva",
    role: "Estagiária em Odontologia",
    image: dentist4,
    description: "Atua na odontologia geral como estagiária, trazendo entusiasmo e dedicação ao aprendizado prático sob supervisão experiente.",
  },
  {
    name: "Natália Albuquerque",
    role: "Recepcionista",
    image: dentist5,
    description: "Atua na recepção e CRC-comercial com simpatia e eficiência, garantindo uma experiência acolhedora desde o primeiro contato.",
  },
  {
    name: "Dra. Carolina Mota",
    role: "Cirurgiã Dentista",
    image: dentist6,
    description: "Atua em ortodontia geral com ênfase em tratamentos com alinhadores invisíveis, proporcionando sorrisos alinhados e discretos.",
  },
  {
    name: "Dra. Adila Zanateli",
    role: "Cirurgiã Dentista",
    image: dentist7,
    description: "Especialista em Endodontia, dedicada a salvar dentes e promover a saúde bucal com técnicas avançadas de tratamento de canal.",
  },
  {
    name: "Dra. Tamiris Golçalves",
    role: "Denticista Estética e Cirurgiã Dentista",
    image: dentist8,
    description: "Cirurgiã dentista profissional com foco em estética orofacial, especializada em harmonização do sorriso e tratamentos estéticos.",
  },
];

const Sobre = () => {
  const valuesRef = useRef(null);
  const teamRef = useRef(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" });
  const teamInView = useInView(teamRef, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-background">
      {/* Header Spacer */}
      <div className="h-24" />

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroClinic}
            alt="Clínica Allineare"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/80" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primary-light text-sm font-semibold tracking-wider uppercase"
            >
              Nossa História
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mt-3 mb-6"
            >
              Sobre a Allineare
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-primary-foreground/80 text-lg leading-relaxed"
            >
              Nascemos do sonho de criar um espaço onde a odontologia vai além dos 
              procedimentos técnicos. Aqui, cada paciente é acolhido com carinho, 
              respeito e a certeza de estar em mãos capacitadas. Nossa missão é 
              transformar sorrisos e, com eles, vidas.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-secondary" ref={valuesRef}>
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">
              O que nos move
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Nossos Valores
            </h2>
            <p className="text-muted-foreground">
              Princípios que guiam cada atendimento e decisão em nossa clínica.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-soft text-center group hover:shadow-card transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-all duration-300">
                  <value.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24" ref={teamRef}>
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">
              Conheça a equipe
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Nossa Equipe
            </h2>
            <p className="text-muted-foreground">
              Profissionais dedicadas a transformar seu sorriso com cuidado e expertise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }} // diminuí o delay para não ficar muito lento com 8 itens
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-3">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-primary-foreground/70 text-sm font-semibold tracking-wider uppercase">
              Nossa Missão
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mt-3 mb-6">
              "Acreditamos que um sorriso saudável transforma não apenas a estética, 
              mas a autoestima e a qualidade de vida de cada pessoa."
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              — Equipe Allineare
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Sobre;