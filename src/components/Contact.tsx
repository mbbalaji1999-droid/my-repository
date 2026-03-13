import { Mail, Linkedin, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <footer className="relative w-full border-t border-white/10 bg-[#111111] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl font-medium tracking-tight text-white/90">
            Let&apos;s Connect
          </h2>
          <p className="text-zinc-500 max-w-sm">
            Available for research collaborations and opportunities in biotechnology and translational medicine.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm font-medium tracking-wide">
          <a href="mailto:mbbalaji1999@gmail.com" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors">
            <Mail className="w-5 h-5" />
            mbbalaji1999@gmail.com
          </a>
          <a href="https://linkedin.com/in/balajimb" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors">
            <Linkedin className="w-5 h-5" />
            balajimb
          </a>
          <div className="flex items-center gap-3 text-zinc-400">
            <Phone className="w-5 h-5" />
            +91-7539969002
          </div>
          <div className="flex items-center gap-3 text-zinc-400">
            <MapPin className="w-5 h-5" />
            Chennai, India
          </div>
        </div>
      </div>
      
      <div className="mx-auto max-w-7xl px-6 md:px-12 mt-24 text-center text-xs text-zinc-600">
        <p>© {new Date().getFullYear()} Balaji M B. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
