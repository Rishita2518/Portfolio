import Navbar from './components/navbar';
import StackedImageCarousel from './components/StackedImageCarousel';
import ModelViewer from './components/ModelViewer';
import ImageCarousel from './components/ImageCarousel';
import ProjectCard from './components/ProjectCard';
import ExperienceCard from './components/ExperienceCard';
import ContactForm from './components/ContactForm';

export default function Home() {
  return (
    <div className="font-sans">
      <Navbar />
      <section id="home" className="relative min-h-screen  items-center overflow-hidden pt-16 px-4 bg-gradient-to-br from-[#FFF7CD] via-[#FFE5EC] to-[#FFF0F5] animate-gradient">
        {/* Decorative elements */}
        <div className="decorative-circle w-96 h-96 bg-pink-300 top-10 -right-20 blur-3xl"></div>
        <div className="decorative-circle w-80 h-80 bg-yellow-200 bottom-10 -left-20 blur-3xl"></div>
        <div className="decorative-circle w-64 h-64 bg-purple-200 top-1/2 left-1/4 blur-2xl"></div>
        
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10 px-4">
          <div className="md:w-1/2 text-center md:text-left  mb-8 md:mb-0 space-y-6">
            <div className="inline-block w-full md:w-auto">
              <h1 className="text-6xl md:text-7xl lg:text-8xl md:mt-10 mt-10 font-display font-bold bg-gradient-to-r from-[#F57799] via-[#FB9B8F] to-[#FF6B9D] bg-clip-text text-transparent mb-4 animate-gradient">
                Rishita
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-[#F57799] to-[#FB9B8F] rounded-full mx-auto md:mx-0"></div>
            </div>
            <p className="text-2xl md:text-3xl font-medium text-gray-700 tracking-wide">UI/UX, Web & Android Development</p>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mx-auto md:mx-0">
              Passionate engineer crafting innovative digital solutions. I blend creativity with cutting-edge technology to build experiences that matter.
            </p>
            <div className="flex gap-4 pt-4 justify-center md:justify-start">
              <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-[#F57799] to-[#FB9B8F] text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                View Projects
              </a>
              <a href="#contact" className="px-8 py-3 glass-effect text-gray-700 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                Get in Touch
              </a>
            </div>
          </div>
          <div className="md:w-1/2 mt-30 mb-20  flex justify-center md:mt-20 animate-float" >
            <ModelViewer />
          </div>
        </div>
      </section>
      <section id="about" className="relative min-h-screen flex items-center bg-gradient-to-br from-white via-pink-50 to-purple-50 pt-16 px-4 overflow-hidden">
        <div className="decorative-circle w-72 h-72 bg-pink-200 top-20 right-10 blur-3xl"></div>
        <div className="decorative-circle w-96 h-96 bg-purple-100 bottom-0 left-0 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10 px-4">
          <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#F57799]/20 to-[#FB9B8F]/20 rounded-full blur-2xl transform scale-110"></div>
              <StackedImageCarousel />
            </div>
          </div>
          <div className="md:w-1/2 text-center md:text-left space-y-6">
            <div className="flex flex-col items-center md:items-start">
              <h2 className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-2">About Me</h2>
              <div className="h-1 w-24 bg-gradient-to-r from-[#F57799] to-[#FB9B8F] rounded-full"></div>
            </div>
            <p className="text-lg  md:mb-20 md:text-xl mb-10 text-gray-600 leading-relaxed glass-effect p-8 rounded-2xl shadow-xl">
              Hello! I'm Rishita, a dedicated engineer with a passion for innovation and technology. As a UI/UX designer and developer specializing in web and Android applications, I craft digital experiences that are not only functional but also delightful to use. My expertise spans modern frameworks and design principles, allowing me to bridge the gap between creative vision and technical implementation. I'm constantly exploring emerging technologies like AI, VR, and blockchain, always eager to push the boundaries of what's possible. When I'm not coding or designing, you'll find me contributing to open-source projects or mentoring aspiring developers. Let's build something amazing together!
            </p>
          </div>
        </div>
      </section>
      <section id="projects" className="relative min-h-screen flex items-center bg-gradient-to-br from-[#FFF7CD] via-white to-[#FFE5EC] pt-16 px-4 overflow-hidden">
        <div className="decorative-circle w-80 h-80 bg-yellow-200 top-0 left-10 blur-3xl"></div>
        <div className="decorative-circle w-72 h-72 bg-pink-300 bottom-20 right-20 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10 px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-[#F57799] to-[#FB9B8F] bg-clip-text text-transparent">Projects</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-[#F57799] to-[#FB9B8F] rounded-full mx-auto"></div>
            <p className="text-xl text-gray-600">Showcase of my best work and creative projects</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 pb-20 lg:grid-cols-3 gap-8 justify-items-center">
            <ProjectCard
              title="E-Commerce Platform"
              description="A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard."
              image="/project1.jpg"
              link="#"
            />
            <ProjectCard
              title="Mobile App UI/UX"
              description="Design and development of a cross-platform mobile app using React Native. Focused on intuitive user experience and modern design principles."
              image="/project2.jpg"
              link="#"
            />
            <ProjectCard
              title="Data Visualization Dashboard"
              description="Interactive dashboard built with D3.js and React for real-time data visualization. Includes charts, graphs, and customizable widgets."
              image="/project3.jpg"
              link="#"
            />
            <ProjectCard
              title="AI-Powered Chatbot"
              description="Intelligent chatbot using natural language processing with Python and TensorFlow. Integrated with web and mobile applications."
              image="/project4.jpg"
              link="#"
            />
            <ProjectCard
              title="Portfolio Website"
              description="Responsive portfolio website built with Next.js and Tailwind CSS. Showcases projects, skills, and contact information."
              image="/project5.jpg"
              link="#"
            />
            <ProjectCard
              title="Blockchain Voting System"
              description="Secure voting platform using blockchain technology. Ensures transparency and immutability of voting records."
              image="/project6.jpg"
              link="#"
            />
          </div>
        </div>
      </section>
      <section id="experience" className="relative min-h-screen flex items-center bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-16 px-4 overflow-hidden">
        <div className="decorative-circle w-96 h-96 bg-purple-200 top-10 right-0 blur-3xl"></div>
        <div className="decorative-circle w-80 h-80 bg-pink-200 bottom-0 left-10 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10 px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-[#F57799] to-[#FB9B8F] bg-clip-text text-transparent">Experience</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-[#F57799] to-[#FB9B8F] rounded-full mx-auto"></div>
            <p className="text-xl text-gray-600">My professional journey and key achievements</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <ExperienceCard
              title="Lloyds Banking Group (Forage)"
              subtitle="UX Design Introduction Job Simulation"
              date="January 2026"
              description={[
                "Conducted competitor analysis and UX research to improve digital banking user experience.",
                "Designed and analyzed customer surveys with 50+ respondents to identify usability pain points.",
                "Performed ethnographic and observational research to derive actionable UX insights.",
                "Created data visualizations to present findings and UX improvement recommendations."
              ]}
              techStack="Remote"
            />
            <ExperienceCard
              title="Tata Group – Tata iQ (Forage)"
              subtitle="Data Analytics Job Simulation"
              date="October 2025"
              description={[
                "Completed AI-driven data analytics and strategy simulation for financial services.",
                "Performed Exploratory Data Analysis (EDA) using GenAI tools to assess data quality and risks.",
                "Designed a no-code predictive modeling framework for customer delinquency risk assessment.",
                "Proposed an AI-powered collections strategy following ethical AI and regulatory guidelines."
              ]}
              techStack="Remote"
            />
            <ExperienceCard
              title="Deloitte Australia (Forage)"
              subtitle="Technology Job Simulation"
              date="October 2025"
              description={[
                "Completed a technology-focused consulting simulation involving development practices.",
                "Authored a technical proposal for a data visualization dashboard including scope and tech stack."
              ]}
              techStack="Remote"
            />
          </div>
         
          
        </div>
      </section>
      <section id="contact" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F57799] via-[#FB9B8F] to-[#FF6B9D] pt-16 px-4 overflow-hidden animate-gradient">
        <div className="decorative-circle w-96 h-96 bg-white/10 top-0 right-0 blur-2xl"></div>
        <div className="decorative-circle w-80 h-80 bg-white/10 bottom-0 left-0 blur-2xl"></div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10 px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-white drop-shadow-lg">Contact Me</h2>
            <div className="h-1 w-24 bg-white rounded-full mx-auto"></div>
            <p className="text-xl text-white/90">Let's work together! Send me a message and I'll get back to you.</p>
          </div>
          <div className="flex justify-center">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
