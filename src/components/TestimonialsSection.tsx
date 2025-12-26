import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria Clara S.",
    treatment: "Alinhadores Invisíveis",
    rating: 5,
    text: "A equipe da Allineare transformou meu sorriso de forma incrível. O tratamento com alinhadores foi muito mais confortável do que eu imaginava, e o resultado superou minhas expectativas.",
  },
  {
    name: "Roberto M.",
    treatment: "Tratamento Estético",
    rating: 5,
    text: "Encontrei na Allineare um atendimento que faz a diferença. Desde a primeira consulta me senti acolhido. A Dra. Renata explicou cada etapa com muita paciência.",
  },
  {
    name: "Ana Paula L.",
    treatment: "Ortodontia",
    rating: 5,
    text: "Profissionais extremamente competentes e atenciosos. O ambiente é super aconchegante e moderno. Recomendo de olhos fechados para toda a família!",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Depoimentos
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            O que nossos pacientes dizem
          </h2>
          <p className="text-muted-foreground">
            A satisfação de quem confia em nós é nossa maior conquista. 
            Veja o que nossos pacientes têm a dizer.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-card rounded-2xl p-8 shadow-soft relative group hover:shadow-card transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/80 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.treatment}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
