import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { motion } from "framer-motion";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-5xl" />, emoji: "🔶" },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-5xl" />, emoji: "🎨" },
  { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400 text-5xl" />, emoji: "💛" },
  { name: "React", icon: <FaReact className="text-cyan-400 text-5xl" />, emoji: "⚛️" },
  { name: "Tailwind", icon: <SiTailwindcss className="text-teal-400 text-5xl" />, emoji: "🌬️" },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600 text-5xl" />, emoji: "🌿" },
];

export default function Skill() {
  return (
    <div
      id="skills"
      className="min-h-screen px-6 py-20 bg-white text-black dark:bg-black dark:text-white transition-colors duration-500 font-['Times_New_Roman']"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-16">My Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 place-items-center">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="w-56 h-56 bg-white dark:bg-gray-900 rounded-2xl shadow-xl flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300"
              title={`${skill.name} ${skill.emoji}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {skill.icon}
              <p className="mt-4 text-xl font-semibold">
                {skill.name} <span>{skill.emoji}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
