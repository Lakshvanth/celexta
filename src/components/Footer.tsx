import Link from "next/link";
import { Twitter, Instagram, Linkedin, Dribbble } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black py-24 border-t border-white/5 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-24">
          <div className="md:col-span-2">
            <Link href="/" className="text-4xl font-black tracking-tighter mb-8 block text-white">
              CEL<span className="text-neutral-600">EXTA.</span>
            </Link>
            <p className="text-xl text-neutral-500 max-w-sm leading-relaxed mb-10 font-light">
              Crafting high-end digital experiences for visionary brands worldwide.
            </p>
            <div className="flex gap-6">
              {[Twitter, Instagram, Linkedin, Dribbble].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 group">
                  <Icon size={20} className="transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.3em] text-white mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "About", "Services", "Portfolio", "Process"].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-neutral-500 hover:text-white transition-colors font-medium">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.3em] text-white mb-8">Company</h4>
            <ul className="space-y-4">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-neutral-500 hover:text-white transition-colors font-medium">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-neutral-600 text-xs font-black uppercase tracking-[0.2em] gap-6">
          <p>&copy; {new Date().getFullYear()} Celexta. All Rights Reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <p>System Status: Operational</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
