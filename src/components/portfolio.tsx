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
        { name: 'C#', level: 80, icon: <Code className="w-5 h-5" /> },
        { name: '.Net Core', level: 90, icon: <Code className="w-5 h-5" /> },
        { name: '.Net 5+', level: 90, icon: <Code className="w-5 h-5" /> },
        { name: 'Entity Framework', level: 70, icon: <Code className="w-5 h-5" /> },
        { name: 'SQL', level: 70, icon: <Code className="w-5 h-5" /> },
        { name: 'PostgreSQL', level: 60, icon: <Code className="w-5 h-5" /> },
        { name: 'Version Control', level: 80, icon: <Code className="w-5 h-5" /> },
        { name: 'React', level: 50, icon: <Code className="w-5 h-5" /> },
        { name: 'TypeScript', level: 65, icon: <Code className="w-5 h-5" /> },
        { name: 'JavaScript', level: 55, icon: <Code className="w-5 h-5" /> },
        { name: 'Team Leadership', level: 70, icon: <Users className="w-5 h-5" /> },
    ];

    const projects: IProject[] = [
        {
            title: "AlphaSheet.io (TeamLead)",
            description: "AlphaSheet is a no-code data automation platform that transforms Google Sheets and Excel into dynamic, real-time business dashboards. It seamlessly connects spreadsheets to CRMs, marketing tools, databases, and APIs—enabling live syncing, AI-powered queries, pivot generation, automated updates, and secure workflows without scripting",
            image: "https://alphasheet.io/wp-content/uploads/2025/07/website-main-connectors-2.png",
            tech: [".NET", "React", "TypeScript", "Microsoft SQL Server", "Azure CI/CD", "Ubuntu 20.0 / Putty"],
            github: "#",
            live: "#"
        },
        {
            title: "Talentsavvy (Fullstack Developer)",
            description: "TalentSavvy offers a unique SaaS suite, ImproveTeam and ManageTeam that empowers technology leaders to cultivate high-performance engineering teams. By employing a businessback methodology, TalentSavvy enhances team performance and operational insights, enabling organizations to build longlasting, cross-functional teams and achieve scalable, impactful digital transformation",
            image: "https://talentsavvy.com/cdn-cgi/imagedelivery/CkSmQAGqpZ-mcWDDI6mu0w/6dfa9fc1-d8fc-4732-12df-2de1f5d43000/original",
            tech: [".NET", "Azure Active Directory API", "PostgreSQL", "React Js", "GitHub CI/CD", "Azure Project /Task Management"],
            github: "#",
            live: "#"
        },
        {
            title: "Vooy - Ride the City (Developer)",
            description: "Vooy (now vooyfarma) a cross-platform mobile application similar to Uber, supporting ride-hailing, logistics, and food delivery (Uber Eats-style) services. The platform had separate driver and user modules, providing real-time tracking, dynamic pricing, and integrated logistics APIs.",
            image: "data:image/png;base64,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",
            tech: [".NET", "Angular", "ServiceStack OrmLite and Dapper", "SignalR (Websocket)", "Redis (Cache)", "Google Routes API", "MySQL"],
            github: "#",
            live: "#"
        },
        {
            title: "ND-CRM (Junior Developer)",
            description: "National Decorators is a Exterior Maintenance company since that takes contract. This CRM application was totally customized for them to manage their entire process - from Quotation to Generating Invoice , collecting Payments and Reconciling Accounts with XERO",
            image: "https://images.squarespace-cdn.com/content/v1/5e70cb07bf0b402af6386e53/1611115287198-1G99O45AWNDC6BXRUTSE/NG+Web+logo-01.png?format=1500w",
            tech: [".NET Core", "MS-SQL Server", "•Windows Services", "XERO Apis"],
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