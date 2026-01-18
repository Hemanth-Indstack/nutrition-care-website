import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setEmail("");
  };

  return (
    <footer id="contact" className="bg-[#2f3e46] text-white pt-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

        {/* ABOUT */}
        <div>
          <h4 className="font-semibold mb-2">About</h4>
          <div className="w-10 h-[3px] bg-[#6f8763] mb-6" />
          <p className="text-sm text-white/80 leading-relaxed">
            We help people build healthy lifestyles through simple,
            sustainable nutrition plans and expert guidance.
          </p>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold mb-2">Contact</h4>
          <div className="w-10 h-[3px] bg-[#6f8763] mb-6" />
          <p className="text-sm mb-4 text-white/80">
            Feel free to contact us for nutrition advice.
          </p>
          <a
            href="tel:+12345678910"
            className="text-sm hover:text-[#6f8763] transition"
          >
            +1 (234) 567-8910
          </a>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <div className="w-10 h-[3px] bg-[#6f8763] mb-6" />
          <ul className="text-sm space-y-3 text-white/80">
            <li><a href="#home" className="hover:text-[#6f8763]">Home</a></li>
            <li><a href="#services" className="hover:text-[#6f8763]">Services</a></li>
            <li><a href="#pricing" className="hover:text-[#6f8763]">Pricing</a></li>
          </ul>
        </div>

        {/* SUBSCRIBE */}
        <div>
          <h4 className="font-semibold mb-2">Subscribe</h4>
          <div className="w-10 h-[3px] bg-[#6f8763] mb-6" />
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              required
              placeholder="Enter a valid email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border-b border-white/40 py-2 outline-none text-sm placeholder:text-white/60"
            />
            <button
              type="submit"
              className="self-start px-6 py-2 rounded-full bg-[#6f8763] hover:bg-[#5f7656] transition text-sm"
            >
              Send Message
            </button>

            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-green-400 text-xs"
              >
                Thank you! Your message has been sent.
              </motion.p>
            )}
          </form>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="text-center text-xs text-white/70 mt-20 pb-10"
      >
        Images from{" "}
        <a
          href="https://www.freepik.com/"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-white"
        >
          Freepik
        </a>
      </motion.p>
    </footer>
  );
}
