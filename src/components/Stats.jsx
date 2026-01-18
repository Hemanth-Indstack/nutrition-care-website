import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { stagger, fadeUp } from "../animations/variants";

/* ---------- Animated Number Component ---------- */
function AnimatedNumber({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) =>
    Math.round(latest)
  );

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, {
        duration: 1.6,
        ease: "easeOut",
      });
    }
  }, [isInView, motionValue, value]);

  return (
    <motion.span ref={ref}>
      {rounded}
    </motion.span>
  );
}

/* ---------- Stats Section ---------- */
export default function Stats() {
  const stats = [
    { value: 10000, suffix: "+", label: "Happy Clients" },
    { value: 500, suffix: "+", label: "Nutrition Plans" },
    { value: 8, suffix: "+", label: "Years Experience" },
  ];

  return (
    <section className="py-28 bg-[#f5f7f4]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12"
      >
        {stats.map((item, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="bg-white rounded-2xl py-14 shadow-sm hover:shadow-lg transition text-center"
          >
            <h3 className="text-5xl font-bold text-[#6f8763] mb-3">
              <AnimatedNumber value={item.value} />
              {item.suffix}
            </h3>

            <p className="text-gray-600 text-base">
              {item.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
