
import React from 'react';
import { Language } from '../types';
import { ShieldCheck, User, ShieldAlert, Languages, ArrowRight } from 'lucide-react';

interface Props {
  onEnterCitizen: () => void;
  onEnterAdmin: () => void;
  lang: Language;
  setLang: (l: Language) => void;
}

const LandingPage: React.FC<Props> = ({ onEnterCitizen, onEnterAdmin, lang, setLang }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-950 flex flex-col items-center justify-center p-6 text-white text-center">
      <div className="mb-8 flex flex-col items-center">
        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl mb-4 transform rotate-3">
          <ShieldCheck className="text-emerald-600" size={48} />
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight mb-2">GovIntel</h1>
        <p className="text-emerald-100 text-lg opacity-90 max-w-md">
          {lang === 'en' ? 'Unified Government Intelligence Platform for Rural India.' : 'ग्रामीण भारत के लिए एकीकृत सरकारी खुफिया मंच।'}
        </p>
      </div>

      <div className="flex items-center space-x-4 mb-12 bg-white/10 p-2 rounded-full backdrop-blur-sm">
        <button 
          onClick={() => setLang('en')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${lang === 'en' ? 'bg-white text-emerald-800' : 'text-white hover:bg-white/20'}`}
        >
          English
        </button>
        <button 
          onClick={() => setLang('hi')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${lang === 'hi' ? 'bg-white text-emerald-800' : 'text-white hover:bg-white/20'}`}
        >
          हिन्दी
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <button 
          onClick={onEnterCitizen}
          className="group relative bg-white text-slate-800 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 text-left"
        >
          <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <User size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-2">{lang === 'en' ? 'I am a Citizen' : 'मैं एक नागरिक हूँ'}</h2>
          <p className="text-slate-500 mb-6">
            {lang === 'en' 
              ? 'Find schemes, check eligibility, and apply easily with voice help.' 
              : 'योजनाएं खोजें, पात्रता जांचें, और आवाज की सहायता से आसानी से आवेदन करें।'}
          </p>
          <div className="flex items-center text-emerald-600 font-bold">
            <span>{lang === 'en' ? 'Get Started' : 'शुरू करें'}</span>
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        <button 
          onClick={onEnterAdmin}
          className="group relative bg-slate-900 text-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 text-left border border-slate-700"
        >
          <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:bg-teal-400 transition-colors">
            <ShieldAlert size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-2">{lang === 'en' ? 'Administrator Login' : 'प्रशासक लॉगिन'}</h2>
          <p className="text-slate-400 mb-6">
            {lang === 'en' 
              ? 'Access district analytics, rule engines, and policy insights.' 
              : 'जिला विश्लेषण, नियम इंजन और नीति अंतर्दृष्टि तक पहुंचें।'}
          </p>
          <div className="flex items-center text-teal-400 font-bold">
            <span>{lang === 'en' ? 'Admin Access' : 'प्रशासक पहुंच'}</span>
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </div>

      <footer className="mt-16 text-emerald-200 text-sm opacity-60">
        © 2025 NIC Prototype • Smart India Hackathon Design
      </footer>
    </div>
  );
};

export default LandingPage;
