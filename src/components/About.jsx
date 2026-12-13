import { motion } from "framer-motion";
import ProfileCard from "./ui/ProfileCard";
import profileImg from "../assets/profile.png";
import { ExternalLink } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const About = () => (
  <motion.section
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    className="flex flex-col lg:flex-row justify-center items-center lg:items-start px-4 sm:px-6 md:px-8 lg:p-5 space-y-8 lg:space-y-0 lg:space-x-2 max-w-4xl mx-auto"
  >
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="w-full max-w-md lg:max-w-none"
    >
      <ProfileCard
        name="Muhammad Umar"
        title="React Native Developer"
        handle="devumarafzal"
        status="CS Graduate"
        contactText="View GitHub"
        avatarUrl={profileImg}
        showUserInfo
        enableTilt
        enableMobileTilt={false}
        location="Faisalabad, Pakistan"
      />
    </motion.div>

    <motion.div
      variants={fadeUp}
      className="flex flex-col justify-center space-y-6 md:space-y-8 w-full lg:max-w-md"
    >
      <motion.h2
        variants={fadeUp}
        className="text-3xl sm:text-4xl font-semibold leading-tight text-center lg:text-left"
      >
        Building digital experiences{" "}
        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#27CBCB] to-[#26D868]">
          that make an impact
        </span>
      </motion.h2>

      <motion.div variants={fadeUp} className="relative pl-6">
        <div className="absolute left-0 top-2 w-1 h-24 bg-linear-to-b from-[#27CBCB] to-[#26D868] rounded-full" />
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          I&apos;m a developer who is passionate about  mobile apps that make everyday life easier. I enjoy
          creating intuitive apps, learning new technologies, and turning ideas
          into products people can use.
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="bg-linear-to-br from-gray-900/50 to-transparent p-4 sm:p-5 rounded-xl border border-gray-800/50"
      >
        <p className="text-[#80978F] text-sm sm:text-base leading-relaxed italic">
          &quot;Good software should solve a real problem and feel simple to
          use.&quot;
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="space-y-3">
        <h3 className="text-lg text-[#80978F] text-center lg:text-left">
          Interests
        </h3>
        <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
          {[
            "React Native",
            "Mobile UI",
            "JavaScript & TypeScript",
            "Problem-Solving",
          ].map((item) => (
            <div key={item} className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#27CBCB] mr-2" />
              <span className="text-xs sm:text-sm text-gray-400">{item}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.a
        variants={fadeUp}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        href="/Muhammad_Umar_CV.pdf"
        target="_blank"
        rel="noreferrer"
        className="w-full flex justify-center border border-gray-700 px-6 py-3 rounded-lg hover:border-[#27CBCB] hover:text-[#27CBCB] transition-all text-center"
      >
        <span className="flex justify-center items-center gap-2">
        View Full CV
        <ExternalLink
          size={18}
          className="group-hover:translate-x-1 transition-transform"
        />
        </span>
      </motion.a>
    </motion.div>
  </motion.section>
);

export default About;
