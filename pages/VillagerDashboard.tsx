
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  User, 
  Search, 
  Mic, 
  CheckCircle2, 
  Clock, 
  LayoutGrid,
  Sparkles,
  ArrowRight,
  Loader2,
  FileText,
  Briefcase,
  AlertCircle,
  Database,
  X,
  Info,
  ChevronRight,
  HelpCircle,
  Star,
  Send,
  MessageCircle,
  MessageSquare,
  ExternalLink,
  History,
  MapPin
} from 'lucide-react';
import { Language, UserProfile, Scheme, Application } from '../types';
import { SCHEMES, INDIAN_STATES_DATA } from '../constants';
import SchemeWizard from './SchemeWizard';
import { startChatAssistant, sendChatMessage } from '../geminiService';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface Props {
  lang: Language;
  profile: UserProfile | null;
  onUpdateProfile: (p: UserProfile) => void;
  view: string;
  setView: (v: any) => void;
  applications: Application[];
  onApply: (schemeId: string) => void;
}

const VillagerDashboard: React.FC<Props> = ({ 
  lang, 
  profile, 
  onUpdateProfile, 
  view, 
  setView,
  applications,
  onApply
}) => {
  const [showProfileForm, setShowProfileForm] = useState(!profile || view === 'settings');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [previewScheme, setPreviewScheme] = useState<Scheme | null>(null);
  
  // Chat state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Form state for state/district selection
  const [formState, setFormState] = useState(profile?.state || '');
  const [formDistrict, setFormDistrict] = useState(profile?.district || '');

  // Derived data for state/district selection from INDIAN_STATES_DATA
  const availableStates = useMemo(() => Object.keys(INDIAN_STATES_DATA).sort(), []);
  const availableDistricts = useMemo(() => (formState ? INDIAN_STATES_DATA[formState] || [] : []), [formState]);

  // Sync form state when profile or view changes (important for settings view)
  useEffect(() => {
    if (profile) {
      setFormState(profile.state);
      setFormDistrict(profile.district);
    }
  }, [profile, view]);

  // Focus search input when in search view
  useEffect(() => {
    if (view === 'search' && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [view]);

  useEffect(() => {
    if (isChatOpen && messages.length === 0) {
      const welcome = lang === 'en' 
        ? `Hello ${profile?.name?.split(' ')[0] || 'Citizen'}! I am GovIntel. How can I help you with government schemes today?`
        : `नमस्ते ${profile?.name?.split(' ')[0] || 'नागरिक'}! मैं गोवइंटेल हूँ। आज मैं सरकारी योजनाओं के बारे में आपकी क्या सहायता कर सकता हूँ?`;
      
      setMessages([{ role: 'assistant', text: welcome }]);
      startChatAssistant(profile || undefined, lang);
    }
  }, [isChatOpen, lang, profile]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: Message = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsAiTyping(true);

    const aiResponse = await sendChatMessage(text);
    setIsAiTyping(false);
    setMessages(prev => [...prev, { role: 'assistant', text: aiResponse || 'Error' }]);
  };

  const handleVoiceSimulate = () => {
    const msg = prompt(lang === 'en' ? "Simulate Voice Input: What would you like to ask?" : "आवाज इनपुट अनुकरण करें: आप क्या पूछना चाहते हैं?");
    if (msg) {
      setIsChatOpen(true);
      handleSendMessage(msg);
    }
  };

  const suggestedQuestions = [
    lang === 'en' ? "Am I eligible for PM Kisan?" : "क्या मैं पीएम किसान के लिए पात्र हूँ?",
    lang === 'en' ? "How to build a pucca house?" : "पक्का घर कैसे बनायें?",
    lang === 'en' ? "List health schemes" : "स्वास्थ्य योजनाओं की सूची दिखाएं",
    lang === 'en' ? "What is MGNREGA?" : "मनरेगा क्या है?"
  ];

  const categories = ['All', ...Array.from(new Set(SCHEMES.map(s => s.category)))];

  const filteredSchemes = useMemo(() => {
    return SCHEMES.filter(scheme => {
      // 1. Search Query Filter
      const matchesSearch = 
        scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        scheme.nameHi.includes(searchQuery) ||
        scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Category Filter
      const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;
      
      // 3. State Filter: Show if it's National (no applicableStates) OR user's state is in applicableStates
      const matchesState = !scheme.applicableStates || (profile?.state && scheme.applicableStates.includes(profile.state));

      return matchesSearch && matchesCategory && matchesState;
    });
  }, [searchQuery, selectedCategory, profile?.state]);

  const ProfileForm = () => (
    <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-blue-100 max-w-3xl mx-auto border border-blue-50">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
          <User size={32} />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-800">
            {lang === 'en' ? 'Your Identity' : 'आपकी पहचान'}
          </h2>
          <p className="text-slate-400 font-medium">This information determines your scheme eligibility</p>
        </div>
      </div>
      
      <form onSubmit={(e) => {
        e.preventDefault();
        const target = e.target as any;
        const formData: UserProfile = {
          name: target.name.value,
          age: parseInt(target.age.value),
          gender: target.gender.value,
          income: parseInt(target.income.value),
          occupation: target.occupation.value,
          disability: target.disability.checked,
          caste: target.caste.value,
          isBPL: target.isBpl.checked,
          landOwned: parseFloat(target.landOwned.value),
          district: target.district.value,
          state: target.state.value
        };
        onUpdateProfile(formData);
        setShowProfileForm(false);
      }} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Full Name' : 'पूरा नाम'}</label>
            <input name="name" type="text" required className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all" defaultValue={profile?.name} placeholder="e.g. Ramesh Kumar" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Age' : 'आयु'}</label>
            <input name="age" type="number" required className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all" defaultValue={profile?.age || 30} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Occupation' : 'व्यवसाय'}</label>
            <select name="occupation" className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all" defaultValue={profile?.occupation || 'Farmer'}>
              <option>Farmer</option>
              <option>Laborer</option>
              <option>Small Business</option>
              <option>Unemployed</option>
              <option>Student</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Gender' : 'लिंग'}</label>
            <select name="gender" className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all" defaultValue={profile?.gender || 'Male'}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Annual Income (₹)' : 'वार्षिक आय (₹)'}</label>
            <input name="income" type="number" required className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all" defaultValue={profile?.income || 50000} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'State' : 'राज्य'}</label>
            <select 
              name="state" 
              required
              className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all" 
              value={formState}
              onChange={(e) => {
                setFormState(e.target.value);
                setFormDistrict(''); // Reset district when state changes
              }}
            >
              <option value="">Select State</option>
              {availableStates.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'District' : 'जिला'}</label>
            <select 
              name="district" 
              required
              disabled={!formState}
              className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all disabled:opacity-50 disabled:bg-slate-50" 
              value={formDistrict}
              onChange={(e) => setFormDistrict(e.target.value)}
            >
              <option value="">{formState ? "Select District" : "Select State First"}</option>
              {availableDistricts.sort().map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Land Owned (Acres)' : 'स्वामित्व वाली भूमि'}</label>
            <input name="landOwned" type="number" step="0.1" required className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all" defaultValue={profile?.landOwned || 0} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Caste Category' : 'जाति श्रेणी'}</label>
            <select name="caste" className="w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all" defaultValue={profile?.caste || 'General'}>
              <option>General</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 py-4">
          <label className="flex-1 flex items-center p-4 rounded-2xl bg-slate-50 border-2 border-transparent hover:border-blue-200 cursor-pointer transition-all">
            <input name="isBpl" type="checkbox" defaultChecked={profile?.isBPL} className="w-6 h-6 text-blue-600 rounded-lg mr-4" />
            <span className="font-bold text-slate-700">{lang === 'en' ? 'I have a BPL Card' : 'बीपीएल कार्ड धारक'}</span>
          </label>
          <label className="flex-1 flex items-center p-4 rounded-2xl bg-slate-50 border-2 border-transparent hover:border-blue-200 cursor-pointer transition-all">
            <input name="disability" type="checkbox" defaultChecked={profile?.disability} className="w-6 h-6 text-blue-600 rounded-lg mr-4" />
            <span className="font-bold text-slate-700">{lang === 'en' ? 'Physical Disability' : 'शारीरिक दिव्यांगता'}</span>
          </label>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 active:scale-[0.98] transition-all">
          {lang === 'en' ? 'Securely Save Profile' : 'प्रोफ़ाइल सुरक्षित रूप से सहेजें'}
        </button>
      </form>
    </div>
  );

  const SchemeModal = ({ scheme, onClose, onApply }: { scheme: Scheme, onClose: () => void, onApply: () => void }) => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-4xl rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        <div className="absolute top-8 right-8 z-20">
          <button onClick={onClose} className="p-4 bg-slate-100/80 backdrop-blur-sm text-slate-400 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all">
            <X size={24} />
          </button>
        </div>
        
        {/* Modal Header */}
        <div className="p-8 sm:p-12 pb-6 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center space-x-8">
            <div className="text-8xl p-6 bg-slate-50 rounded-[2.5rem] transform -rotate-3 hover:rotate-0 transition-transform">{scheme.icon}</div>
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-blue-100">
                  {scheme.category}
                </span>
                {scheme.applicableStates && (
                   <span className="bg-amber-100 text-amber-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-[0.2em] flex items-center">
                     <MapPin size={10} className="mr-1" /> {scheme.applicableStates[0]} Specific
                   </span>
                )}
                <span className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">GovIntel Verified</span>
              </div>
              <h2 className="text-4xl font-black text-slate-800 leading-tight mb-1">
                {lang === 'en' ? scheme.name : scheme.nameHi}
              </h2>
              <p className="text-slate-400 text-lg font-bold italic opacity-60">
                {lang === 'en' ? scheme.nameHi : scheme.name}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 sm:p-12 pt-6 space-y-12">
          {/* Detailed About */}
          <section>
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-blue-600 mb-6 flex items-center">
              <Info size={18} className="mr-3" />
              {lang === 'en' ? 'Scheme Overview' : 'योजना का अवलोकन'}
            </h3>
            <p className="text-slate-600 text-xl font-medium leading-relaxed bg-slate-50/50 p-6 rounded-3xl border border-slate-100 italic">
              "{lang === 'en' ? scheme.description : scheme.descriptionHi}"
            </p>
          </section>

          {/* Detailed Benefits */}
          {(scheme.benefits || scheme.benefitsHi) && (
            <section>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-emerald-600 mb-6 flex items-center">
                <Star size={18} className="mr-3" />
                {lang === 'en' ? 'Direct Benefits' : 'प्रत्यक्ष लाभ'}
              </h3>
              <div className="bg-emerald-50/30 p-8 rounded-[2.5rem] border border-emerald-100">
                <p className="text-emerald-900 text-lg font-bold leading-relaxed">
                  {lang === 'en' ? (scheme.benefits || scheme.description) : (scheme.benefitsHi || scheme.descriptionHi)}
                </p>
              </div>
            </section>
          )}

          {/* Eligibility & Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-indigo-600 mb-6 flex items-center">
                <CheckCircle2 size={18} className="mr-3" />
                {lang === 'en' ? 'Who is Eligible?' : 'कौन पात्र है?'}
              </h3>
              <div className="space-y-3">
                {Object.entries(scheme.eligibilityRules).map(([key, val]) => (
                  <div key={key} className="flex items-center p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-indigo-200 transition-colors">
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-4"></div>
                    <span className="font-bold text-slate-700 capitalize text-sm">
                      {key.replace(/([A-Z])/g, ' $1')}:
                    </span>
                    <span className="ml-2 font-black text-indigo-600 text-sm">
                      {typeof val === 'boolean' ? (val ? (lang === 'en' ? 'Yes' : 'हाँ') : (lang === 'en' ? 'No' : 'नहीं')) : String(val)}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-orange-600 mb-6 flex items-center">
                <FileText size={18} className="mr-3" />
                {lang === 'en' ? 'Keep Documents Ready' : 'दस्तावेज तैयार रखें'}
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {['Aadhaar Card', 'Income Certificate', 'Bank Passbook', 'Passport Photo'].map((doc) => (
                  <div key={doc} className="flex items-center p-4 bg-orange-50/20 border border-orange-100 rounded-2xl">
                    <ChevronRight size={16} className="text-orange-400 mr-3" />
                    <span className="font-black text-slate-600 text-sm uppercase tracking-wider">{doc}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="bg-blue-600 p-8 rounded-[3rem] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl shadow-blue-100">
            <div className="flex items-center space-x-6 text-center sm:text-left">
              <div className="p-4 bg-white/20 rounded-3xl backdrop-blur-md">
                 <HelpCircle size={32} />
              </div>
              <div>
                <h4 className="text-2xl font-black">{lang === 'en' ? 'Need Help?' : 'क्या आपको मदद चाहिए?'}</h4>
                <p className="text-blue-100 font-bold opacity-80">{lang === 'en' ? 'Our AI assistant is ready to guide you step-by-step.' : 'हमारा एआई सहायक आपका मार्गदर्शन करने के लिए तैयार है।'}</p>
              </div>
            </div>
            <button 
              onClick={() => setIsChatOpen(true)}
              className="whitespace-nowrap bg-white text-blue-600 px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
               {lang === 'en' ? 'Talk to GovIntel' : 'गोवइंटेल से बात करें'}
            </button>
          </section>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-8 sm:p-10 border-t border-slate-50 flex flex-col sm:flex-row gap-6 flex-shrink-0 bg-slate-50/30">
          <button 
            onClick={onApply}
            className="flex-1 bg-white border-4 border-blue-600 text-blue-600 py-5 px-8 rounded-3xl font-black text-lg shadow-xl hover:bg-blue-50 active:scale-[0.98] transition-all flex items-center justify-center space-x-3 group"
          >
            <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
            <span>{lang === 'en' ? 'Check My Eligibility' : 'मेरी पात्रता जांचें'}</span>
          </button>
          
          <button 
            onClick={onApply}
            className="flex-1 bg-slate-900 text-white py-5 px-8 rounded-3xl font-black text-lg shadow-2xl hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 group"
          >
            <span>{lang === 'en' ? 'Apply Now' : 'अभी आवेदन करें'}</span>
            <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );

  // Chat Widget Component
  const ChatWidget = () => (
    <>
      <div className={`fixed inset-0 z-[70] transition-all duration-500 pointer-events-none ${isChatOpen ? 'bg-slate-900/40 backdrop-blur-md opacity-100' : 'opacity-0'}`}></div>
      
      <div className={`fixed bottom-6 right-6 z-[80] transition-all duration-500 transform ${isChatOpen ? 'translate-y-0 opacity-100 w-[90vw] md:w-[450px] h-[70vh]' : 'translate-y-4 opacity-0 pointer-events-none w-[450px] h-0'}`}>
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col h-full border border-blue-50">
          {/* Chat Header */}
          <div className="bg-blue-600 p-6 flex items-center justify-between text-white flex-shrink-0">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <Sparkles size={24} />
              </div>
              <div>
                <h4 className="font-black text-lg leading-tight">GovIntel AI</h4>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Always Online • Rural Expert</span>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
                <div className={`max-w-[85%] p-4 rounded-[1.5rem] font-medium shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 rounded-tl-none border border-blue-50'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isAiTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-blue-50 p-4 rounded-[1.5rem] rounded-tl-none flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length < 3 && (
            <div className="p-4 flex flex-wrap gap-2 flex-shrink-0 bg-white border-t border-slate-50">
              {suggestedQuestions.map((q, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleSendMessage(q)}
                  className="text-xs font-black bg-blue-50 text-blue-600 px-4 py-2 rounded-xl hover:bg-blue-600 hover:text-white transition-all border border-blue-100/50"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-6 bg-white flex-shrink-0 border-t border-slate-100">
            <div className="relative flex items-center">
              <input 
                type="text"
                placeholder={lang === 'en' ? "Type or say something..." : "टाइप करें या कुछ कहें..."}
                className="w-full pl-6 pr-16 py-4 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-700"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
              />
              <button 
                onClick={() => handleSendMessage(inputMessage)}
                className="absolute right-2 p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Persistent Chat Toggle */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-[80] w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce [animation-iteration-count:3]"
        >
          <MessageSquare size={32} />
        </button>
      )}
    </>
  );

  if (showProfileForm || view === 'settings') return <ProfileForm />;
  if (selectedScheme) return <SchemeWizard scheme={selectedScheme} profile={profile!} lang={lang} onBack={() => setSelectedScheme(null)} onComplete={() => onApply(selectedScheme.id)} />;

  if (view === 'applications') {
    return (
      <div className="space-y-10 max-w-5xl mx-auto pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-blue-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-blue-100">
              <History size={32} />
            </div>
            <div>
              <h2 className="text-4xl font-black text-slate-800 tracking-tight">
                {lang === 'en' ? 'My Applications' : 'मेरे आवेदन'}
              </h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-1">Real-time status tracking</p>
            </div>
          </div>
          <div className="flex bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
             <div className="px-4 py-2 border-r border-slate-100 text-center">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</p>
                <p className="text-xl font-black text-slate-800">{applications.length}</p>
             </div>
             <div className="px-4 py-2 text-center">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Approved</p>
                <p className="text-xl font-black text-green-600">{applications.filter(a => a.status === 'Approved').length}</p>
             </div>
          </div>
        </div>

        {applications.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {applications.map(app => {
              const scheme = SCHEMES.find(s => s.id === app.schemeId);
              return (
                <div key={app.id} className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-50 flex flex-col md:flex-row md:items-center justify-between shadow-sm hover:shadow-xl hover:border-blue-100 transition-all group">
                  <div className="flex items-center space-x-8">
                    <div className="text-6xl p-4 bg-slate-50 rounded-3xl group-hover:scale-110 transition-transform">
                      {scheme?.icon || '📜'}
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-800 mb-1">
                        {lang === 'en' ? (scheme?.name || 'Unknown Scheme') : (scheme?.nameHi || 'अज्ञात योजना')}
                      </h4>
                      <div className="flex flex-wrap items-center gap-y-2 gap-x-4">
                        <span className="text-sm font-black text-slate-400 flex items-center">
                           <Database size={14} className="mr-2" /> ID: {app.id}
                        </span>
                        <span className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden sm:block"></span>
                        <span className="text-sm font-black text-slate-400 flex items-center">
                           <Clock size={14} className="mr-2" /> {app.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 md:mt-0 flex flex-col md:items-end gap-4">
                    <div className="flex items-center space-x-3">
                       {app.status === 'Rejected' && (
                         <div className="flex items-center text-xs font-black text-red-500 bg-red-50 px-4 py-2 rounded-xl italic">
                           <AlertCircle size={14} className="mr-2" /> {app.remarks || 'Documentation Issues'}
                         </div>
                       )}
                       <span className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-lg ${
                        app.status === 'Approved' ? 'bg-green-600 text-white shadow-green-100' : 
                        app.status === 'Pending' ? 'bg-amber-500 text-white shadow-amber-100' : 'bg-slate-800 text-white shadow-slate-100'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <button className="flex items-center space-x-2 text-blue-600 font-black text-sm hover:translate-x-1 transition-transform uppercase tracking-widest">
                       <span>{lang === 'en' ? 'View Details' : 'विवरण देखें'}</span>
                       <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-[4rem] p-20 text-center border-4 border-dashed border-slate-100 flex flex-col items-center">
             <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-8">
                <FileText size={48} />
             </div>
             <h3 className="text-3xl font-black text-slate-800 mb-4">No Applications Yet</h3>
             <p className="text-slate-400 font-medium max-w-sm mx-auto leading-relaxed">
               You haven't applied for any government schemes yet. Go to the discovery hub to find schemes you are eligible for.
             </p>
             <button 
                onClick={() => setView('search')}
                className="mt-10 bg-blue-600 text-white px-10 py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-blue-100 hover:scale-105 transition-all"
             >
                {lang === 'en' ? 'Explore Schemes' : 'योजनाएं देखें'}
             </button>
          </div>
        )}
        <ChatWidget />
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-20">
      <ChatWidget />
      {previewScheme && (
        <SchemeModal 
          scheme={previewScheme} 
          onClose={() => setPreviewScheme(null)} 
          onApply={() => {
            setSelectedScheme(previewScheme);
            setPreviewScheme(null);
          }}
        />
      )}

      {/* Dynamic Welcome Banner - Hide if in Search mode for focus */}
      {view !== 'search' && (
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 rounded-[3rem] p-10 text-white shadow-2xl shadow-blue-200 animate-in fade-in duration-500">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight tracking-tighter">
                {lang === 'en' ? `Welcome back, ${profile?.name?.split(' ')[0]}!` : `वापसी पर स्वागत है, ${profile?.name?.split(' ')[0]}!`}
              </h2>
              <p className="text-blue-100 text-lg font-medium opacity-90">
                {lang === 'en' 
                  ? 'We identified 3 high-probability schemes for you today. Your verification status is 85% complete.' 
                  : 'हमने आज आपके लिए 3 उच्च-संभावित योजनाओं की पहचान की है।'}
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center space-x-2 border border-white/20">
                  <Briefcase size={18} className="text-blue-300" />
                  <span className="font-bold text-sm uppercase tracking-wider">{profile?.occupation}</span>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center space-x-2 border border-white/20">
                  <Database size={18} className="text-green-300" />
                  <span className="font-bold text-sm uppercase tracking-wider">Vault: 4 Docs</span>
                </div>
              </div>
            </div>
            <button 
              onClick={handleVoiceSimulate}
              className="group flex items-center space-x-4 bg-white text-blue-700 px-8 py-5 rounded-[2rem] font-black shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              <div className={`p-3 rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors`}>
                <Mic size={24} />
              </div>
              <div className="text-left">
                <p className="text-sm uppercase tracking-widest font-black opacity-60 leading-none mb-1">AI Assistant</p>
                <span className="text-lg leading-none">{lang === 'en' ? 'Voice Query' : 'आवाज सहायता'}</span>
              </div>
            </button>
          </div>
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <LayoutGrid size={240} />
          </div>
        </div>
      )}

      {/* Discovery Hub */}
      <section className={`space-y-8 ${view === 'search' ? 'mt-4' : ''}`}>
        {view === 'search' && (
          <div className="flex items-center space-x-4 mb-4">
             <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
               <Search size={24} />
             </div>
             <h2 className="text-4xl font-black text-slate-800 tracking-tight">
                {lang === 'en' ? 'Find Government Schemes' : 'सरकारी योजनाएं खोजें'}
             </h2>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="relative flex-1 w-full group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={24} />
            <input 
              ref={searchInputRef}
              type="text"
              placeholder={lang === 'en' ? "Search schemes by name or category..." : "नाम या श्रेणी के आधार पर योजनाएं खोजें..."}
              className="w-full pl-16 pr-6 py-5 rounded-[2rem] border-2 border-slate-100 focus:border-blue-500 outline-none bg-white shadow-xl shadow-slate-100/50 focus:shadow-blue-100 transition-all font-semibold"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-3 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-2xl text-sm font-black whitespace-nowrap transition-all uppercase tracking-widest ${
                  selectedCategory === cat 
                  ? 'bg-slate-900 text-white shadow-xl' 
                  : 'bg-white text-slate-400 border border-slate-100 hover:bg-slate-50'
                }`}
              >
                {cat === 'All' ? (lang === 'en' ? 'All' : 'सभी') : cat}
              </button>
            ))}
          </div>
        </div>

        {filteredSchemes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSchemes.map((scheme) => (
              <div 
                key={scheme.id}
                className="bg-white border-2 border-slate-50 rounded-[2.5rem] p-8 hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="text-6xl transform group-hover:scale-110 transition-transform origin-left">{scheme.icon}</div>
                  {scheme.applicableStates && (
                    <div className="bg-amber-50 text-amber-600 px-3 py-1 rounded-xl flex items-center text-[10px] font-black uppercase tracking-widest border border-amber-100 shadow-sm">
                      <MapPin size={12} className="mr-1" /> {scheme.applicableStates[0]}
                    </div>
                  )}
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-3 leading-tight">
                  {lang === 'en' ? scheme.name : scheme.nameHi}
                </h3>
                <p className="text-slate-500 font-medium mb-8 flex-1 leading-relaxed">
                  {lang === 'en' ? scheme.description : scheme.descriptionHi}
                </p>
                <div className="flex items-center justify-between pt-6 border-t-2 border-slate-50">
                  <span className="bg-blue-50 text-blue-700 text-xs font-black px-4 py-2 rounded-xl uppercase tracking-widest">
                    {scheme.category}
                  </span>
                  <button 
                    onClick={() => setPreviewScheme(scheme)}
                    className="flex items-center space-x-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold group-hover:bg-blue-600 transition-colors shadow-lg"
                  >
                    <span>{lang === 'en' ? 'Check' : 'जांचें'}</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] p-20 text-center border-4 border-dashed border-slate-100 shadow-sm">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
              <Search size={48} />
            </div>
            <h3 className="text-3xl font-black text-slate-800 mb-4">No results found</h3>
            <p className="text-slate-400 max-w-sm mx-auto font-medium">Try different keywords or check your spelling for better results. Some schemes may only be available for specific states.</p>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
              className="mt-10 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-100 hover:scale-105 transition-transform"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default VillagerDashboard;
