import { Mail } from "lucide-react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navigate = [
    ["Home", "top"],
    ["About", "about"],
    ["Stack", "stack"],
    ["Projects", "projects"],
    ["Contact", "contact"],
  ];

  return (
    <footer className="relative mx-auto max-w-6xl overflow-hidden px-4 pb-0 pt-10 sm:px-6 md:px-8">
      <div className="flex flex-col gap-12 sm:gap-16">
        <div>
          <p className="max-w-4xl text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.9] tracking-[-0.07em] text-gray-100">
            Let&apos;s build
            <span className="block text-gray-500">
              something meaningful together.
            </span>
          </p>
        </div>

        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gray-500">
              Email
            </p>
            <a
              href="mailto:mumarafzal9@gmail.com"
              className="group inline-flex items-center gap-2 text-sm font-medium text-gray-200 transition-colors hover:text-[#27CBCB]"
            >
              <Mail size={15} className="text-[#27CBCB]" />
              <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#27CBCB] after:transition-[width] after:duration-300 group-hover:after:w-full">
                mumarafzal9@gmail.com
              </span>
            </a>
          </div>

          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gray-500">
              Socials
            </p>
            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/in/umar-afzal-37956b326/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#27CBCB]/40 bg-[#27CBCB]/10 text-gray-200 transition-all hover:-translate-y-1 hover:border-[#27CBCB] hover:bg-[#27CBCB] hover:text-[#101318]"
              >
                <FaLinkedinIn size={14} />
              </a>
              <a
                href="https://github.com/devumarafzal"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#27CBCB]/40 bg-[#27CBCB]/10 text-gray-200 transition-all hover:-translate-y-1 hover:border-[#27CBCB] hover:bg-[#27CBCB] hover:text-[#101318]"
              >
                <FaGithub size={16} />
              </a>
              <a
                href="mailto:mumarafzal9@gmail.com"
                aria-label="Email"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#27CBCB]/40 bg-[#27CBCB]/10 text-gray-200 transition-all hover:-translate-y-1 hover:border-[#27CBCB] hover:bg-[#27CBCB] hover:text-[#101318]"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700/80 pt-8">
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {navigate.map(([label, id]) => (
              <a
                key={label}
                href={`#${id}`}
                className="text-gray-300 transition-colors hover:text-[#27CBCB]"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-3 text-xs text-gray-500 sm:flex-row">
          <p>Available worldwide · Pakistan</p>
          <p>© {currentYear} devumarafzal</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="-mx-4 mt-14 h-[clamp(4rem,11vw,9rem)] overflow-hidden sm:-mx-6 md:-mx-8"
        aria-label="Muhammad Umar Afzal"
      >
        <p className="text-center whitespace-nowrap text-[clamp(5rem,17vw,13rem)] font-semibold leading-[0.72] tracking-[-0.1em] text-gray-100/95">
          DEVUMARAFZAL
        </p>
      </motion.div>

    </footer>
  );
};

export default Footer;
