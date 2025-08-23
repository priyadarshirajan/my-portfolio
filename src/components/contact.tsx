import React, { useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';



interface ContactProps {
  isVisible?: boolean;
  contact: IContact;
  onSubmit?: (formData: { name: string; email: string; message: string }) => void;
}

const Contact: React.FC<ContactProps> = ({ 
  isVisible = true,
  contact,
  onSubmit
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContactSubmit = () => {
    if (onSubmit) {
      onSubmit(formData);
    } else {
      // Default behavior
      console.log('Form submitted:', formData);
      alert('Message sent! (This is a demo)');
    }
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section 
      id="contact" 
      className={`py-20 px-6 bg-gray-800/50 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white">Let's work together!</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              I'm always interested in new opportunities and exciting projects.
              Whether you have a project in mind or just want to chat about technology,
              feel free to reach out.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-blue-400 mr-3" />
                <span className="text-gray-300">{contact.email}</span>
              </div>
              <div className="flex items-center">
                <Github className="w-5 h-5 text-blue-400 mr-3" />
                <span className="text-gray-300">{contact.github}</span>
              </div>
              <div className="flex items-center">
                <Linkedin className="w-5 h-5 text-blue-400 mr-3" />
                <span className="text-gray-300">{contact.linkedin}</span>
              </div>
            </div>
          </div>
          {/* <div className="bg-gray-800/80 p-8 rounded-xl">
            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none text-white placeholder-gray-400"
                />
              </div>
              <button
                onClick={handleContactSubmit}
                className="w-full px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-white font-medium"
              >
                Send Message
              </button>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Contact;