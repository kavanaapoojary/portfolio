export default function About() {
  return (
    <div className="min-h-screen bg-black text-white font-Times New Roman flex items-center justify-center px-6">
      <div className="max-w-3xl w-full text-center space-y-8 animate-fade-in">
        {/* Profile Image */}
        <div className="flex justify-center">
          <img
            src="/images/profile1.jpeg"
            alt="Kavana"
            className="w-40 h-40 rounded-full border-4 border-blue-400 shadow-lg hover:scale-110 hover:shadow-blue-500/50 transition duration-300"
          />
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-bold text-blue-400">About Me</h2>

        {/* Paragraph */}
        <p className="text-lg text-gray-300 leading-relaxed">
          Hi! I'm <span className="text-blue-400 font-bold">Kavana</span>, a third-year diploma student at{" "}
          <span className="text-blue-400 font-semibold">Karnataka (Govt.) Polytechnic College</span>. 
          I have a strong interest in technology and a growing passion for web development and building full-stack applications.
          My goal is to become a skilled software engineer and make meaningful contributions to the tech industry.
          <br /><br />
          I enjoy working with modern tools like <span className="font-semibold text-white">React</span> and <span className="font-semibold text-white">Tailwind CSS</span>. 
          I'm always excited to learn new web technologies, experiment with creative designs, and continuously improve my skills to bring innovative ideas to life on screen.
        </p>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 hover:scale-105 transform transition duration-300"
        >
          Download Resume
        </a>
      </div>
    </div>
  );
}
