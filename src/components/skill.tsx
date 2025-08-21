import { useState, useEffect, JSX } from 'react';

interface ISkillProps {
  skills: ISkill[];
}

export default function Skill({ skills }: ISkillProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '-50px'
      }
    );

    const skillsElement = document.getElementById('skills');
    if (skillsElement) {
      observer.observe(skillsElement);
    }

    return () => {
      if (skillsElement) {
        observer.unobserve(skillsElement);
      }
    };
  }, []);

  return (
    <section 
      id="skills" 
      className={`py-20 px-6 bg-gray-800/50 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Skills & Expertise
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill: ISkill, index: number) => (
            <div 
              key={skill.name} 
              className="bg-gray-800/80 p-6 rounded-xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
              style={{ 
                animationDelay: `${index * 100}ms` 
              }}
            >
              <div className="flex items-center mb-4">
                {skill.icon}
                <span className="ml-3 text-lg font-semibold text-white">{skill.name}</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{ 
                    width: isVisible ? `${skill.level}%` : '0%',
                    transitionDelay: `${index * 100}ms`
                  }}
                ></div>
              </div>
              
              <span className="text-sm text-gray-400">{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}