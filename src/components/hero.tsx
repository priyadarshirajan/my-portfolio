import { ChevronDown } from 'lucide-react';

// ScrollIndicator component
function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <ChevronDown className="w-6 h-6 text-gray-400" />
    </div>
  );
}

export default function Hero() {
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="h-screen flex items-center justify-center relative overflow-hidden bg-gray-900">
      {/* Gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
      
      {/* Animated stars/particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i: number) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>
      
      {/* Main content */}
      <div className="text-center z-10 px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Full Stack Developer
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          I am a Problem Solver and Solution Giver, I never say impossible.
          Since I am just a beginer in the industry so I firmly believe in
          hard-work, learning and adoption.
        </p>
        
        {/* Action buttons */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-white font-medium"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 border border-gray-600 rounded-full hover:border-blue-500 hover:text-blue-400 transition-all duration-300 text-white font-medium"
          >
            Get In Touch
          </button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
}