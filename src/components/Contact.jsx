import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => (
  <section className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-24">
    <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-24 items-start">
      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-xs uppercase tracking-[0.3em] text-[#27CBCB] mb-6">Let&apos;s talk</p>
        <a href="mailto:mumarafzel9@gmail.com" className="group block max-w-3xl break-words text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-gray-100 transition-colors hover:text-[#27CBCB]">
          mumarafzel9@gmail.com
          <ArrowUpRight aria-hidden="true" className="ml-2 inline-block h-[0.55em] w-[0.55em] align-top transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="lg:pt-10">
        <p className="max-w-md text-base leading-relaxed text-gray-400 sm:text-lg">Open to conversations about React Native, mobile products, and interesting ideas. The quickest way to reach me is email.</p>
        <a href="mailto:mumarafzel9@gmail.com" className="mt-8 inline-flex items-center gap-2 rounded-sm border border-[#27CBCB]/50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#27CBCB] transition-colors hover:bg-[#27CBCB]/10">Send a message <ArrowUpRight size={15} /></a>
      </motion.div>
    </div>
  </section>
);

export default Contact;
