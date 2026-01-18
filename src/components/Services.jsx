import { motion } from "framer-motion";
import { stagger, fadeUp } from "../animations/variants";

const services = [
  {
    title: "Personalized Plans",
    text: "Nutrition plans carefully tailored to your body, goals, and daily routine.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
  },
  {
    title: "Expert Guidance",
    text: "Professional advice from certified nutrition and wellness experts.",
    image: "https://tse4.mm.bing.net/th/id/OIP.UQSuILd8M-xUCTs0gNAgAwHaEr?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Healthy Habits",
    text: "Simple and sustainable habits that support long-term health.",
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-white">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-7xl mx-auto px-6"
      >
        {/* SECTION HEADING */}
        <motion.div
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">
            Our Services
          </h2>
          <p className="text-gray-600">
            Everything you need to start and maintain a healthy lifestyle.
          </p>
        </motion.div>

        {/* SERVICE CARDS */}
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-[#f5f7f4] rounded-2xl overflow-hidden transition hover:-translate-y-2 hover:shadow-xl"
            >
              {/* IMAGE */}
              <div className="h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className="p-8 text-center">
                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
