import { Mail, MapPin, Phone, Send, Github, Linkedin, Instagram, Loader2 } from "lucide-react";
import { useState } from "react";

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulating success
    setTimeout(() => {
      alert("Message Sent! I'll get back to you soon.");
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <span className="px-4 py-1 text-xs font-bold rounded-full bg-primary/10 text-primary uppercase">Connect</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Get In Touch</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8 p-8 rounded-3xl bg-secondary/10 border border-border">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary"><Mail /></div>
                <div><p className="text-xs text-muted-foreground uppercase">Email</p><p className="font-medium">rehmanmcpe12@email.com</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary"><MapPin /></div>
                <div><p className="text-xs text-muted-foreground uppercase">Location</p><p className="font-medium">Pakistan</p></div>
              </div>
            </div>
            
            <div className="pt-8">
              <p className="text-sm text-muted-foreground mb-4">Follow My Journey</p>
              <div className="flex gap-4">
                {[Github, Linkedin, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="p-3 rounded-xl bg-background border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all"><Icon size={20} /></a>
                ))}
              </div>
            </div>
          </div>

          <form className="p-8 rounded-3xl bg-card border border-border shadow-lg space-y-6" onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required className="w-full p-4 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary outline-none" />
            <input type="email" placeholder="Your Email" required className="w-full p-4 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary outline-none" />
            <textarea placeholder="Tell me about your project..." rows={4} required className="w-full p-4 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary outline-none resize-none" />
            <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90">
              {isSubmitting ? <Loader2 className="animate-spin" /> : <>Send Message <Send size={18} /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};