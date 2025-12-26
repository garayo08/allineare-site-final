import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import aligners from "@/assets/aligners.jpeg";
import preenchimento from "@/assets/preenchimento.jpg";
import recontorno from "@/assets/recontorno.jpg";
import officeImage from "@/assets/office-interior.jpg";
import scan3d from "@/assets/3dScan.jpg";
import whitening from "@/assets/clareamento.jpg";

type Category = "all" | "aligners" | "orthodontics" | "aesthetics";

const treatments = [
  {
    id: 1,
    title: "Alinhadores Invisíveis",
    category: "aligners" as const,
    description: "Correção ortodôntica discreta e confortável com tecnologia de ponta.",
    image: aligners,
  },
  {
    id: 2,
    title: "Sorriso Perfeito",
    category: "aesthetics" as const,
    description: "Resultado de tratamento estético completo com harmonização do sorriso.",
    image: preenchimento,
  },
  {
    id: 3,
    title: "Consultório Moderno",
    category: "all" as const,
    description: "Ambiente projetado para seu conforto e segurança durante os procedimentos.",
    image: officeImage,
  },
  {
    id: 4,
    title: "Tratamento Ortodôntico",
    category: "orthodontics" as const,
    description: "Correção de posicionamento dental e recontorno estético com acompanhamento personalizado.",
    image: recontorno,
  },
  {
    id: 5,
    title: "Clareamento Dental",
    category: "aesthetics" as const,
    description: "Dentes mais brancos e brilhantes com técnicas seguras e eficazes.",
    image: whitening,
  },
  {
    id: 6,
    title: "Planejamento Digital",
    category: "aligners" as const,
    description: "Visualize seu tratamento antes mesmo de começar com tecnologia 3D.",
    image: scan3d,
  },
];

const categories = [
  { id: "all" as const, label: "Todos" },
  { id: "aligners" as const, label: "Alinhadores Invisíveis" },
  { id: "orthodontics" as const, label: "Ortodontia" },
  { id: "aesthetics" as const, label: "Estética" },
];

const Trabalhos = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredTreatments =
    activeCategory === "all"
      ? treatments
      : treatments.filter((t) => t.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header Spacer */}
      <div className="h-24" />

      {/* Hero Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary text-sm font-semibold tracking-wider uppercase"
          >
            Nosso Portfólio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4"
          >
            Nossos Trabalhos
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Conheça alguns dos resultados que alcançamos com nossos pacientes. 
            Cada sorriso é único e tratado com dedicação total.
          </motion.p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16" ref={ref}>
        <div className="container mx-auto px-4 lg:px-8">
          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "bg-secondary text-foreground/70 hover:bg-secondary/80"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTreatments.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-500"
              >
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Overlay Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <h3 className="font-display text-xl font-semibold text-primary-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-primary-foreground/80 text-sm">
                    {item.description}
                  </p>
                </div>

                {/* Default Content */}
                <div className="p-6 group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
          >
            Quer ver seu sorriso aqui?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto"
          >
            Agende sua avaliação e descubra qual tratamento é ideal para você.
          </motion.p>
          <motion.a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center justify-center h-14 px-10 text-base font-semibold rounded-xl bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-all duration-300 shadow-elevated"
          >
            Agendar Avaliação
          </motion.a>
        </div>
      </section>
    </div>
  );
};

export default Trabalhos;
