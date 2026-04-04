import React, { useState, useEffect } from 'react';
import { Briefcase, Code, User, Download, Calendar, Sparkles, Target, Github, Linkedin, Twitter, Mail, Star, Gamepad2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AboutSection = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const achievements = [
    { number: "5+", label: "Projects", icon: <Briefcase className="h-5 w-5" />, suffix: "" },
    { number: "CS", label: "Student", icon: <Calendar className="h-5 w-5" />, suffix: "" },
    { number: "Indie", label: "Dev", icon: <Target className="h-5 w-5" />, suffix: "" },
    { number: "Music", label: "Producer", icon: <Music className="h-5 w-5" />, suffix: "" }
  ];

  const techStack = [
    { category: "Game Dev", items: ["C#", "Unity", "Retro FPS Design", "Horror Mechanics"] },
    { category: "Programming", items: ["Java", "Digital Logic Design", "OOP Concepts", "Data Structures"] },
    { category: "Creative", items: ["FL Studio", "Synthwave/Phonk", "AI Art Generation", "Web Setup"] }
  ];

  const tabContent = {
    personal: "I am a dedicated Computer Science student with a vision to become a professional Game Developer. I thrive at the intersection of complex coding and creative storytelling.",
    professional: "Currently mastering C# and Java. I have experience building retro-style shooters and setting up functional business websites with integrated payment systems.",
    approach: "My philosophy is 'Atmosphere First'. Whether it's the haunting soundscape of a horror game or the rhythmic pulse of a Phonk track, I focus on the player's emotional journey."
  };

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="about" className="relative py-16 md:py-28 px-4 sm:px-6 lg:px-12 bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      <div className="container mx-auto max-w-7xl relative">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-2xl bg-primary/10 border border-primary/20 mb-6 group cursor-pointer">
            <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-primary tracking-wide">MY STORY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">Turning Logic</span>
            <span className="block text-primary">Into Digital Art</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
          <div className="xl:col-span-2 space-y-8">
            <div className="bg-card/50 border border-border rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
              <div className="relative">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-3xl font-bold mb-2">Abdul Rehman</h2>
                    <p className="text-primary text-lg font-semibold mb-6">Game Developer & Music Producer</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                      {achievements.map((achievement, index) => (
                        <div key={index} className="p-3 rounded-xl bg-background/50 border border-border hover:border-primary/30 transition-all">
                          <div className="flex flex-col items-center justify-center">
                            {achievement.icon}
                            <div className="font-bold text-lg mt-1">{achievement.number}</div>
                            <div className="text-[10px] text-muted-foreground uppercase">{achievement.label}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex border-b border-border mb-6">
                  {['personal', 'professional', 'approach'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-3 text-sm font-medium transition-all ${activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}>
                      {tab.toUpperCase()}
                    </button>
                  ))}
                </div>
                <div className="min-h-[120px]">
                  <p className="text-lg text-muted-foreground leading-relaxed">{tabContent[activeTab]}</p>
                </div>
              </div>
            </div>

            <div className="bg-card/50 border border-border rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><Code className="h-6 w-6 text-primary" />Skills Arsenal</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {techStack.map((stack, i) => (
                  <div key={i} className="bg-background/50 p-6 rounded-2xl border border-border group hover:border-primary/30 transition-all">
                    <h4 className="font-bold mb-4 text-primary">{stack.category}</h4>
                    <div className="space-y-2">
                      {stack.items.map((item, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-muted-foreground"><div className="w-1.5 h-1.5 bg-primary rounded-full" />{item}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-card/50 border border-border rounded-3xl p-8 shadow-2xl text-center">
              <h3 className="text-xl font-bold mb-6">Let's Build Something</h3>
              <div className="space-y-4">
                <a href="#contact" className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold block hover:scale-105 transition-transform">Start Collaboration</a>
                <a href="mailto:your-email@gmail.com" className="w-full py-4 border border-border rounded-xl font-bold block hover:bg-primary/5 transition-all">Contact via Email</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
