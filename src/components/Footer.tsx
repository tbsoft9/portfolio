import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 w-full py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-transparent via-slate-800 to-transparent h-[1px] mb-8"></div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-lg font-black text-blue-100 uppercase tracking-tighter">
            ARCHITECT.AI
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <Link
              className="text-xs uppercase tracking-widest font-bold text-slate-500 hover:text-blue-200 transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              LinkedIn
            </Link>
            <Link
              className="text-xs uppercase tracking-widest font-bold text-slate-500 hover:text-blue-200 transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              GitHub
            </Link>
            <Link
              className="text-xs uppercase tracking-widest font-bold text-slate-500 hover:text-blue-200 transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Twitter
            </Link>
            <Link
              className="text-xs uppercase tracking-widest font-bold text-slate-500 hover:text-blue-200 transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Resume
            </Link>
          </div>
          <div className="text-[10px] text-slate-600 font-mono tracking-widest text-center md:text-left">
            © 2024 OBSIDIAN LIQUID ARCHITECT. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
