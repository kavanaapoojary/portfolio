import { motion } from "framer-motion";

export default function Home() {
  const scrollToSkills = () => {
    const section = document.getElementById("skills");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-black via-gray-900 to-black font-['Times_New_Roman'] text-white text-center px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl font-extrabold mb-6">
          Hi, I'm{" "}
          <span className="text-pink-400 font-extrabold tracking-wide">Kavana</span> 👋
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          A creative and detail-oriented web developer passionate about building
          modern interfaces using <span className="font-semibold text-white">React</span> and{" "}
          <span className="font-semibold text-white">Tailwind CSS</span>.
        </p>
        <button
          onClick={scrollToSkills}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 hover:scale-105 transition duration-300"
        >
          View My Skills
        </button>
      </motion.div>

      <motion.div
        onClick={scrollToSkills}
        className="absolute bottom-8 cursor-pointer"
        initial={{ y: 0 }}
        animate={{ y: [0, 10, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "easeInOut",
        }}
      >
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </div>
  );
}
