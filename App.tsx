
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  BarChart3, 
  Settings as SettingsIcon, 
  Home, 
  FileText, 
  HelpCircle,
  Menu,
  X,
  Languages,
  ShieldCheck,
  Search,
  Bell
} from 'lucide-react';
import { Language, UserProfile, Application } from './types';
import LandingPage from './pages/LandingPage';
import VillagerDashboard from './pages/VillagerDashboard';
import AdminDashboard from './pages/AdminDashboard';

type ViewState = 'dashboard' | 'search' | 'applications' | 'settings' | 'admin-schemes' | 'admin-analytics';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [mode, setMode] = useState<'landing' | 'citizen' | 'admin'>('landing');
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [applications, setApplications] = useState<Application[]>([
    { id: 'APP-101', schemeId: 'mgnrega', userId: 'user1', status: 'Approved', date: '12 Oct 2024' },
    { id: 'APP-102', schemeId: 'pm-kisan', userId: 'user1', status: 'Pending', date: '25 Nov 2024' },
    { id: 'APP-103', schemeId: 'pmay-g', userId: 'user1', status: 'Rejected', date: '05 Jan 2025', remarks: 'Income document unclear' }
  ]);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'PMAY-G Application Approved', unread: true },
    { id: 2, text: 'New Scheme: PM-Kisan 2025 launched', unread: true }
  ]);

  useEffect(() => {
    const saved = localStorage.getItem('govintel_profile');
    if (saved) setUserProfile(JSON.parse(saved));
    const savedApps = localStorage.getItem('govintel_apps');
    if (savedApps) setApplications(JSON.parse(savedApps));
  }, []);

  const handleProfileSave = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('govintel_profile', JSON.stringify(profile));
    setMode('citizen');
    setCurrentView('dashboard');
  };

  const handleNewApplication = (schemeId: string) => {
    const newApp: Application = {
      id: `APP-${Math.floor(1000 + Math.random() * 9000)}`,
      schemeId,
      userId: userProfile?.name || 'anonymous',
      status: 'Pending',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    const updatedApps = [newApp, ...applications];
    setApplications(updatedApps);
    localStorage.setItem('govintel_apps', JSON.stringify(updatedApps));
    setCurrentView('applications');
  };

  const NavItem = ({ icon: Icon, label, active, onClick }: any) => (
    <button
      onClick={() => {
        onClick();
        setIsSidebarOpen(false);
      }}
      className={`flex items-center space-x-3 w-full p-3 rounded-xl transition-all duration-200 ${
        active ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'
      }`}
    >
      <Icon size={20} />
      <span className="font-semibold">{label}</span>
    </button>
  );

  if (mode === 'landing') {
    return <LandingPage onEnterCitizen={() => setMode('citizen')} onEnterAdmin={() => setMode('admin')} lang={lang} setLang={setLang} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-blue-200 shadow-lg">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black text-slate-800 tracking-tighter">GovIntel</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-500">
              <X size={28} />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {mode === 'citizen' ? (
              <>
                <NavItem icon={Home} label={lang === 'en' ? 'Dashboard' : 'डैशबोर्ड'} active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
                <NavItem icon={Search} label={lang === 'en' ? 'Find Schemes' : 'योजना खोजें'} active={currentView === 'search'} onClick={() => setCurrentView('search')} />
                <NavItem icon={FileText} label={lang === 'en' ? 'My Applications' : 'मेरे आवेदन'} active={currentView === 'applications'} onClick={() => setCurrentView('applications')} />
                <NavItem icon={SettingsIcon} label={lang === 'en' ? 'Profile Settings' : 'प्रोफ़ाइल सेटिंग्स'} active={currentView === 'settings'} onClick={() => setCurrentView('settings')} />
              </>
            ) : (
              <>
                <NavItem icon={BarChart3} label="Policy Analytics" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
                <NavItem icon={SettingsIcon} label="Scheme Management" active={currentView === 'admin-schemes'} onClick={() => setCurrentView('admin-schemes')} />
                <NavItem icon={Users} label="Village Directory" active={currentView === 'admin-analytics'} onClick={() => setCurrentView('admin-analytics')} />
              </>
            )}
            <NavItem icon={HelpCircle} label={lang === 'en' ? 'Help & Support' : 'सहायता'} onClick={() => {}} />
          </nav>

          <div className="p-4 border-t bg-slate-50 space-y-2">
            <button 
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center space-x-2 text-slate-600 hover:text-blue-600 transition-colors w-full p-2 font-medium"
            >
              <Languages size={18} />
              <span>{lang === 'en' ? 'हिन्दी में बदलें' : 'Switch to English'}</span>
            </button>
            <button 
              onClick={() => { setMode('landing'); setCurrentView('dashboard'); }}
              className="flex items-center space-x-2 text-red-500 hover:text-red-700 transition-colors w-full p-2 font-medium"
            >
              <X size={18} />
              <span>{lang === 'en' ? 'Logout' : 'लॉग आउट'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0 z-10">
          <div className="flex items-center">
            <button onClick={() => setIsSidebarOpen(true)} className="md:hidden p-2 -ml-2 text-slate-600 mr-2">
              <Menu size={28} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                {mode === 'citizen' ? (lang === 'en' ? 'Citizen Portal' : 'नागरिक पोर्टल') : 'Admin Governance Dashboard'}
              </h1>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{currentView.replace('-', ' ')}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="relative p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Bell size={24} />
              {notifications.some(n => n.unread) && (
                <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
              )}
            </button>
            <div className="flex items-center space-x-4 border-l pl-6">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-bold text-slate-800">{userProfile?.name || 'Authorized User'}</span>
                <span className="text-xs text-blue-600 font-bold">{mode.toUpperCase()}</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100">
                {userProfile?.name?.charAt(0) || 'A'}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50/50">
          {mode === 'citizen' ? (
            <VillagerDashboard 
              lang={lang} 
              profile={userProfile} 
              onUpdateProfile={handleProfileSave}
              view={currentView}
              setView={setCurrentView}
              applications={applications}
              onApply={handleNewApplication}
            />
          ) : (
            <AdminDashboard currentView={currentView} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
