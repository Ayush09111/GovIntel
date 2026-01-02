
import React, { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart,
  Area,
  Legend
} from 'recharts';
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Target, 
  Map as MapIcon,
  Save,
  Plus,
  Edit2,
  Trash2,
  Search,
  Clock,
  Database,
  UploadCloud,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';
import { MOCK_ANALYTICS, SCHEMES, ALL_INDIA_DISTRICTS } from '../constants';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444'];

interface Props {
  currentView: string;
}

const AdminDashboard: React.FC<Props> = ({ currentView }) => {
  const [editingScheme, setEditingScheme] = useState<string | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [selectedState, setSelectedState] = useState<string>('All States');
  const [searchQuery, setSearchQuery] = useState('');

  const states = useMemo(() => ['All States', ...Array.from(new Set(ALL_INDIA_DISTRICTS.map(d => d.state)))], []);

  const filteredDistricts = useMemo(() => {
    return ALL_INDIA_DISTRICTS.filter(d => {
      const matchesState = selectedState === 'All States' || d.state === selectedState;
      const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesState && matchesSearch;
    });
  }, [selectedState, searchQuery]);

  const handleImportData = () => {
    setIsImporting(true);
    setTimeout(() => {
      setIsImporting(false);
      alert("All-India Database Sync Complete: Imported 1.2M records from NIC central server.");
    }, 2000);
  };

  const StatCard = ({ title, value, delta, icon: Icon, color }: any) => (
    <div className="bg-white p-8 rounded-[2rem] border-2 border-slate-50 shadow-sm hover:shadow-xl transition-all">
      <div className="flex justify-between items-start mb-6">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${color}`}>
          <Icon size={28} />
        </div>
        <span className={`text-xs font-black px-3 py-1 rounded-lg uppercase tracking-widest ${delta > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {delta > 0 ? '+' : ''}{delta}%
        </span>
      </div>
      <h3 className="text-slate-400 text-sm font-black uppercase tracking-[0.2em] mb-1">{title}</h3>
      <p className="text-4xl font-black text-slate-800 tracking-tighter">{value}</p>
    </div>
  );

  if (currentView === 'admin-schemes') {
    return (
      <div className="space-y-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-800">Policy Engine</h2>
            <p className="text-slate-400 font-medium">Configure All-India eligibility parameters and reasoning logic</p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={handleImportData}
              disabled={isImporting}
              className="flex items-center space-x-2 bg-slate-100 text-slate-700 px-6 py-4 rounded-2xl font-black hover:bg-slate-200 transition-all disabled:opacity-50"
            >
              {isImporting ? <RefreshCw className="animate-spin" size={20} /> : <UploadCloud size={20} />}
              <span>Sync NIC Data</span>
            </button>
            <button className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-4 rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all">
              <Plus size={20} />
              <span>Add New Scheme</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {SCHEMES.map(scheme => (
            <div key={scheme.id} className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-50 shadow-sm hover:border-blue-200 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center space-x-6">
                  <div className="text-5xl">{scheme.icon}</div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800 leading-tight">{scheme.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs font-black bg-blue-50 text-blue-600 px-3 py-1 rounded-lg uppercase tracking-widest">{scheme.category}</span>
                      <span className="text-xs font-bold text-slate-400">ID: {scheme.id.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => setEditingScheme(editingScheme === scheme.id ? null : scheme.id)}
                    className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    <Edit2 size={20} />
                  </button>
                  <button className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              {editingScheme === scheme.id && (
                <div className="mt-8 pt-8 border-t-2 border-slate-50">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">System Eligibility Rules (JSON)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="block text-xs font-bold text-slate-500 uppercase">Policy Description</label>
                      <textarea className="w-full p-4 rounded-2xl border-2 border-slate-100 font-medium text-slate-700 h-32 focus:border-blue-500 outline-none" defaultValue={scheme.description} />
                    </div>
                    <div className="space-y-4">
                      <label className="block text-xs font-bold text-slate-500 uppercase">Machine Logic</label>
                      <textarea className="w-full p-4 rounded-2xl border-2 border-slate-100 font-mono text-xs text-blue-600 h-32 focus:border-blue-500 outline-none" defaultValue={JSON.stringify(scheme.eligibilityRules, null, 2)} />
                    </div>
                  </div>
                  <div className="mt-8 flex justify-end space-x-4">
                    <button onClick={() => setEditingScheme(null)} className="px-6 py-3 rounded-xl font-bold text-slate-400 hover:bg-slate-50">Cancel</button>
                    <button className="flex items-center space-x-2 bg-slate-900 text-white px-8 py-3 rounded-xl font-black shadow-lg">
                      <Save size={18} />
                      <span>Sync Changes</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (currentView === 'admin-analytics') {
    return (
      <div className="space-y-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black text-slate-800">All-India Village Directory</h2>
            <p className="text-slate-400 font-medium">Monitoring {ALL_INDIA_DISTRICTS.length} pilot districts across 8 states</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {states.map(state => (
              <button 
                key={state}
                onClick={() => setSelectedState(state)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  selectedState === state ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-slate-500 border border-slate-100 hover:bg-slate-50'
                }`}
              >
                {state}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            className="w-full pl-16 pr-8 py-5 rounded-[2rem] bg-white border-2 border-slate-50 font-bold outline-none focus:border-blue-500 shadow-sm" 
            placeholder="Search by District Name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDistricts.map(d => (
            <div key={d.name} className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border-2 border-transparent hover:border-blue-100 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-black text-slate-800">{d.name}</h3>
                <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded uppercase tracking-tighter">{d.state}</span>
              </div>
              <div className="space-y-4 flex-1">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-2xl">
                  <span className="text-xs font-bold text-green-700">Approvals</span>
                  <span className="font-black text-green-700">{d.approved.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-2xl">
                  <span className="text-xs font-bold text-red-700">Rejections</span>
                  <span className="font-black text-red-700">{d.rejected.toLocaleString()}</span>
                </div>
                <div className="pt-4 mt-auto border-t border-slate-50">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Disbursed</span>
                    <span className="text-sm font-black text-slate-800">₹{d.disbursed} Cr</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full" style={{ width: `${(d.approved / d.apps) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard title="National Reach" value="45,820" delta={12} icon={Users} color="bg-blue-600" />
        <StatCard title="Funds Settled" value="₹78.2 Cr" delta={21} icon={TrendingUp} color="bg-emerald-600" />
        <StatCard title="Pending Review" value="1,241" delta={-18} icon={Clock} color="bg-amber-500" />
        <StatCard title="Policy Impact" value="72.8%" delta={8} icon={Target} color="bg-indigo-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[3.5rem] border-2 border-slate-50 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-2xl font-black text-slate-800 flex items-center">
                <MapIcon className="mr-3 text-blue-600" size={28} />
                Regional Penetration
              </h3>
              <p className="text-xs text-slate-400 font-bold uppercase mt-1">Applications vs Approvals by District</p>
            </div>
            <button className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">Report</button>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ALL_INDIA_DISTRICTS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)', padding: '16px'}}
                  cursor={{fill: '#f8fafc'}}
                />
                <Legend iconType="circle" />
                <Bar dataKey="apps" fill="#94a3b8" radius={[10, 10, 0, 0]} name="Total Apps" barSize={16} />
                <Bar dataKey="approved" fill="#2563eb" radius={[10, 10, 0, 0]} name="Approved" barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3.5rem] border-2 border-slate-50 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-2xl font-black text-slate-800 flex items-center">
                <TrendingUp className="mr-3 text-indigo-600" size={28} />
                Citizen Funnel
              </h3>
              <p className="text-xs text-slate-400 font-bold uppercase mt-1">Conversion drop-off analysis</p>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-indigo-600 uppercase">Live</span>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_ANALYTICS.funnel}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={5} fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full border border-blue-600/30">
              <Database size={16} />
              <span className="text-xs font-black uppercase tracking-widest">Database Health</span>
            </div>
            <h3 className="text-4xl font-black tracking-tighter leading-tight">National Governance Intelligence Console</h3>
            <p className="text-slate-400 text-lg font-medium max-w-lg leading-relaxed">
              GovIntel has successfully synchronized with NIC central databases. Real-time monitoring enabled for 28 States and 8 Union Territories.
            </p>
            <div className="flex items-center space-x-6">
               <div className="flex items-center space-x-2">
                 <CheckCircle2 className="text-emerald-500" size={20} />
                 <span className="font-bold text-sm">Server Status: Optimal</span>
               </div>
               <div className="flex items-center space-x-2">
                 <RefreshCw className="text-blue-500" size={20} />
                 <span className="font-bold text-sm">Last Sync: 4m ago</span>
               </div>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center lg:items-end">
            <div className="text-center lg:text-right mb-10">
              <p className="text-8xl font-black text-blue-500 mb-2 tracking-tighter">1.2M</p>
              <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-sm leading-none">Records Processed</p>
            </div>
            <button 
              onClick={handleImportData}
              disabled={isImporting}
              className="group flex items-center space-x-4 bg-white text-slate-900 px-10 py-6 rounded-3xl font-black text-xl shadow-2xl hover:bg-blue-600 hover:text-white transition-all active:scale-95 disabled:opacity-50"
            >
              {isImporting ? <RefreshCw className="animate-spin" /> : <Database />}
              <span>{isImporting ? 'Syncing...' : 'Force Global Sync'}</span>
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none transform translate-x-20 -translate-y-20">
          <UploadCloud size={600} />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
