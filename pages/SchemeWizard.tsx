
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  ChevronRight, 
  FileText, 
  AlertCircle,
  Loader2,
  Trophy
} from 'lucide-react';
import { Scheme, UserProfile, EligibilityEvaluation } from '../types';
import { getAIEvaluation } from '../geminiService';

interface Props {
  scheme: Scheme;
  profile: UserProfile;
  lang: string;
  onBack: () => void;
  onComplete: () => void;
}

const SchemeWizard: React.FC<Props> = ({ scheme, profile, lang, onBack, onComplete }) => {
  const [step, setStep] = useState(1);
  const [evaluation, setEvaluation] = useState<EligibilityEvaluation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const runEval = async () => {
      setLoading(true);
      const res = await getAIEvaluation(profile, scheme);
      setEvaluation(res);
      setLoading(false);
    };
    runEval();
  }, [profile, scheme]);

  const steps = [
    { id: 1, label: 'Eligibility', icon: CheckCircle },
    { id: 2, label: 'Documents', icon: FileText },
    { id: 3, label: 'Review', icon: AlertCircle }
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        <p className="text-slate-600 font-medium">GovIntel is analyzing your eligibility...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={onBack} className="flex items-center text-slate-500 mb-6 hover:text-slate-800">
        <ArrowLeft className="mr-2" size={20} />
        Back to Dashboard
      </button>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border">
        {/* Wizard Header */}
        <div className="bg-slate-50 px-8 py-6 border-b flex items-center justify-between">
          <div className="flex space-x-8">
            {steps.map((s) => (
              <div key={s.id} className={`flex items-center space-x-2 ${step >= s.id ? 'text-blue-600' : 'text-slate-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= s.id ? 'border-blue-600 bg-blue-50' : 'border-slate-300'}`}>
                  {step > s.id ? <CheckCircle size={16} /> : s.id}
                </div>
                <span className="font-bold hidden sm:inline">{s.label}</span>
              </div>
            ))}
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Step {step} of 3</span>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4">
              <div className={`p-6 rounded-2xl mb-8 flex items-start space-x-6 ${evaluation?.verdict === 'Yes' ? 'bg-green-50 border-2 border-green-200' : 'bg-orange-50 border-2 border-orange-200'}`}>
                <div className={`p-4 rounded-xl ${evaluation?.verdict === 'Yes' ? 'bg-green-600' : 'bg-orange-500'} text-white`}>
                  {evaluation?.verdict === 'Yes' ? <Trophy size={32} /> : <AlertCircle size={32} />}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    {lang === 'en' ? (evaluation?.verdict === 'Yes' ? 'You are Eligible!' : 'Partial Eligibility') : (evaluation?.verdict === 'Yes' ? 'आप पात्र हैं!' : 'आंशिक पात्रता')}
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    {lang === 'en' ? evaluation?.reason : evaluation?.reasonHi}
                  </p>
                  <div className="mt-4 flex items-center space-x-4">
                    <span className="text-sm font-bold uppercase tracking-wider text-slate-500">Confidence Score</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full max-w-[100px] overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: `${(evaluation?.confidence || 0) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl">
                <h4 className="font-bold text-slate-800 mb-4">Required Documents</h4>
                <ul className="space-y-2">
                  <li className="flex items-center text-slate-600"><CheckCircle size={16} className="text-green-500 mr-2"/> Aadhaar Card</li>
                  <li className="flex items-center text-slate-600"><CheckCircle size={16} className="text-green-500 mr-2"/> Income Certificate</li>
                  <li className="flex items-center text-slate-600"><CheckCircle size={16} className="text-slate-300 mr-2"/> Bank Passbook (Missing)</li>
                </ul>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="border-2 border-dashed border-slate-200 p-12 rounded-3xl text-center">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Upload Bank Passbook</h3>
                <p className="text-slate-500 mb-6 text-sm">Clear photo of the front page is required.</p>
                <input type="file" className="hidden" id="file-upload" />
                <label htmlFor="file-upload" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold cursor-pointer hover:bg-blue-700 transition-colors">
                  Take a Photo
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={64} />
              </div>
              <h2 className="text-3xl font-bold mb-4">Ready to Submit!</h2>
              <p className="text-slate-500 max-w-md mx-auto mb-8">
                Your application for {scheme.name} is complete. Our digital assistant has verified all data.
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl text-left max-w-sm mx-auto mb-8">
                <p className="text-sm text-slate-600">Reference ID: <strong>GOV-2024-8842</strong></p>
                <p className="text-sm text-slate-600">Expected Approval: <strong>7-10 Days</strong></p>
              </div>
            </div>
          )}

          <div className="mt-12 flex justify-between">
            <button 
              onClick={() => setStep(s => Math.max(1, s - 1))}
              className={`px-8 py-3 rounded-xl font-bold transition-colors ${step === 1 ? 'invisible' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              Previous
            </button>
            <button 
              onClick={() => {
                if(step === 3) onComplete();
                else setStep(s => s + 1);
              }}
              className="bg-slate-900 text-white px-10 py-3 rounded-xl font-bold flex items-center hover:bg-black transition-colors"
            >
              {step === 3 ? 'Confirm & Finish' : 'Next Step'}
              <ChevronRight className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchemeWizard;
