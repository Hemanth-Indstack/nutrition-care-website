import { motion } from "framer-motion";
import { stagger, fadeUp } from "../animations/variants";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Bengaluru",
    text: "The nutrition plan helped me feel healthier and more energetic without changing my routine too much.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rahul Verma",
    location: "Hyderabad",
    text: "Simple guidance, easy meal plans, and great support. I finally feel consistent with my diet.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Anjali Mehta",
    location: "Pune",
    text: "This program made healthy eating practical and stress-free. Highly recommended!",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-[#f5f7f4]">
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
            What Our Clients Say
          </h2>
          <p className="text-gray-600">
            Real stories from people who improved their lifestyle with us.
          </p>
        </motion.div>

        {/* TESTIMONIAL CARDS */}
        <div className="grid md:grid-cols-3 gap-12">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="
                bg-white
                rounded-2xl
                p-10
                text-center
                shadow-sm
                transition
                hover:-translate-y-2
                hover:shadow-xl
              "
            >
              {/* USER IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-full mx-auto mb-6 object-cover"
              />

              {/* TEXT */}
              <p className="text-gray-600 italic mb-6 leading-relaxed">
                “{item.text}”
              </p>

              {/* NAME */}
              <h4 className="font-semibold">
                {item.name}
              </h4>

              <span className="text-sm text-gray-500">
                {item.location}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
