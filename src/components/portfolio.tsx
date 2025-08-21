import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, ExternalLink, Code, Palette, Zap, Users } from 'lucide-react';
import Header from '../shared/header';
import Footer from '../shared/footer';
import About from './about';
import Hero from './hero';
import Skill from './skill';
import Projects from './project';
import Project from './project';
import Contact from './contact';

interface VisibilityState {
    [key: string]: boolean;
}

const Portfolio: React.FC = () => {
    const [activeSection, setActiveSection] = useState<string>('home');
    const [isVisible, setIsVisible] = useState<VisibilityState>({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setIsVisible(prev => ({
                        ...prev,
                        [entry.target.id]: entry.isIntersecting
                    }));
                });
            },
            { threshold: 0.1 }
        );

        document.querySelectorAll('section[id]').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const skills: ISkill[] = [
        { name: 'React', level: 90, icon: <Code className="w-5 h-5" /> },
        { name: 'TypeScript', level: 85, icon: <Code className="w-5 h-5" /> },
        { name: 'JavaScript', level: 85, icon: <Code className="w-5 h-5" /> },
        { name: 'UI/UX Design', level: 80, icon: <Palette className="w-5 h-5" /> },
        { name: 'Node.js', level: 75, icon: <Zap className="w-5 h-5" /> },
        { name: 'Team Leadership', level: 70, icon: <Users className="w-5 h-5" /> },
    ];

    const projects: IProject[] = [
        {
            title: "E-Commerce Platform",
            description: "Full-stack e-commerce solution with React, TypeScript, Node.js, and MongoDB",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
            tech: ["React", "TypeScript", "Node.js", "MongoDB", "Stripe"],
            github: "#",
            live: "#"
        },
        {
            title: "Task Management App",
            description: "Collaborative task management tool with real-time updates and TypeScript",
            image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop",
            tech: ["Vue.js", "TypeScript", "Firebase", "Tailwind CSS"],
            github: "#",
            live: "#"
        },
        {
            title: "Data Visualization Dashboard",
            description: "Interactive dashboard for data analysis built with TypeScript",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
            tech: ["React", "TypeScript", "D3.js", "Python", "FastAPI"],
            github: "#",
            live: "#"
        },
        {
            title: "Data Visualization Dashboard",
            description: "Interactive dashboard for data analysis built with TypeScript",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
            tech: ["React", "TypeScript", "D3.js", "Python", "FastAPI"],
            github: "#",
            live: "#"
        }
    ];

    const ScrollIndicator: React.FC = () => (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-white/70" />
        </div>
    );

    const scrollToSection = (sectionId: string): void => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleContactSubmit = (): void => {
        alert('Thanks for your message! This is a demo form.');
    };

    return (
        <div className="bg-gray-900 text-white min-h-screen">
            <Header
                onSectionClick={scrollToSection}
                name="Rajan Priyadarshi"
                sections={['home', 'about', 'skills', 'projects', 'contact']}
            />

            <Hero />

            <About />

            <Skill skills={skills} />

            <Project projects={projects} />

            <Contact
                contact={{
                    email: "kumarrkp214@gmail.com",
                    github: "https://github.com/priyadarshirajan",
                    linkedin: "https://www.linkedin.com/in/rajan-priyadarshi-7b1757170/"
                }}
            />

            <Footer />

        </div>
    );
};

export default Portfolio;