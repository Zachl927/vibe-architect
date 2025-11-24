import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Bug, Check, Cloud, Code, Cpu, Download, Lightbulb, MessageSquare, RefreshCw, Rocket, Save, Wrench } from 'lucide-react';
import { getApps, initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInAnonymously, signInWithCustomToken } from 'firebase/auth';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import StepCard from './components/StepCard.jsx';
import IdeationPanel from './components/phases/IdeationPanel.jsx';
import TuningPanel from './components/phases/TuningPanel.jsx';
import PlanningPanel from './components/phases/PlanningPanel.jsx';
import BuildingPanel from './components/phases/BuildingPanel.jsx';
import DebuggingPanel from './components/phases/DebuggingPanel.jsx';
import RefiningPanel from './components/phases/RefiningPanel.jsx';
import DeploymentPanel from './components/phases/DeploymentPanel.jsx';
import ExportPanel from './components/phases/ExportPanel.jsx';
import { MODEL_FAST, MODEL_SMART } from './constants/models.js';
import { SYSTEM_PROMPTS } from './constants/systemPrompts.js';
import { callGemini, cleanJSON, extractCode } from './services/gemini.js';
import { downloadFile } from './utils/download.js';

const getFirebaseConfig = () => {
  const config = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
  };

  if (!config.apiKey || !config.authDomain || !config.projectId || !config.appId) {
    return null;
  }

  return config;
};

const formatTemplate = (template, values) =>
  template.replace(/{{(.*?)}}/g, (_, key) => values[key.trim()] ?? '');

const phases = [
  { id: 'ideation', title: 'Ideation', icon: Lightbulb },
  { id: 'tuning', title: 'Fine-Tuning', icon: MessageSquare },
  { id: 'planning', title: 'Planning', icon: Cpu },
  { id: 'building', title: 'Building', icon: Code },
  { id: 'debugging', title: 'Debugging', icon: Bug },
  { id: 'refining', title: 'Refining', icon: Wrench },
  { id: 'deployment', title: 'Deployment', icon: Rocket },
  { id: 'export', title: 'Export', icon: Download }
];

const App = () => {
  const [apiKey, setApiKey] = useState('');
  const [currentPhase, setCurrentPhase] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [saveStatus, setSaveStatus] = useState('idle'); // idle, saving, saved
  const [user, setUser] = useState(null);

  const [ideas, setIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [feedbackAnswers, setFeedbackAnswers] = useState({});
  const [surveyAnswers, setSurveyAnswers] = useState({});
  const [projectPlan, setProjectPlan] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [debugReport, setDebugReport] = useState('');
  const [refinedCode, setRefinedCode] = useState('');
  const [deploymentGuide, setDeploymentGuide] = useState('');

  const dbRef = useRef(null);
  const firebaseEnabledRef = useRef(false);
  const appNamespace = import.meta.env.VITE_APP_NAMESPACE || 'default-app-id';

  useEffect(() => {
    const config = getFirebaseConfig();
    if (!config) {
      console.warn('Firebase configuration not provided. Cloud persistence disabled.');
      return undefined;
    }

    const initializeFirebase = async () => {
      try {
        const app = getApps().length ? getApps()[0] : initializeApp(config);
        const auth = getAuth(app);
        dbRef.current = getFirestore(app);
        firebaseEnabledRef.current = true;

        const token = import.meta.env.VITE_FIREBASE_CUSTOM_TOKEN;
        if (token) {
          await signInWithCustomToken(auth, token);
        } else {
          await signInAnonymously(auth);
        }

        return onAuthStateChanged(auth, async (currentUser) => {
          setUser(currentUser);
          if (currentUser && dbRef.current) {
            try {
              const docRef = doc(dbRef.current, 'artifacts', appNamespace, 'users', currentUser.uid, 'settings', 'api_config');
              const docSnap = await getDoc(docRef);
              if (docSnap.exists() && docSnap.data().apiKey) {
                setApiKey(docSnap.data().apiKey);
                setSaveStatus('saved');
              }
            } catch (loadError) {
              console.error('Error loading settings:', loadError);
            }
          }
        });
      } catch (firebaseError) {
        console.error('Firebase initialization failed:', firebaseError);
        setError('Unable to initialize Firebase. Check your configuration.');
        return undefined;
      }
    };

    const unsubscribePromise = initializeFirebase();

    return () => {
      unsubscribePromise?.then((unsubscribe) => unsubscribe && unsubscribe());
    };
  }, [appNamespace]);

  const saveApiKey = async () => {
    if (!user || !apiKey || !firebaseEnabledRef.current || !dbRef.current) return;
    setSaveStatus('saving');
    try {
      await setDoc(doc(dbRef.current, 'artifacts', appNamespace, 'users', user.uid, 'settings', 'api_config'), {
        apiKey
      });
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (saveError) {
      console.error('Error saving key:', saveError);
      setSaveStatus('idle');
    }
  };

  const generateIdeas = async (isRetry = false) => {
    if (!apiKey) {
      setError('Please enter your Gemini API Key first.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const prompt = isRetry ? `User feedback: ${JSON.stringify(feedbackAnswers)}` : 'Generate ideas.';
      const systemPrompt = isRetry
        ? formatTemplate(SYSTEM_PROMPTS.feedback, {
            industry: feedbackAnswers.industry ?? 'Any',
            audience: feedbackAnswers.audience ?? 'Any',
            stack: feedbackAnswers.stack ?? 'Any'
          })
        : SYSTEM_PROMPTS.ideation;

      const result = await callGemini(apiKey, MODEL_FAST, prompt, systemPrompt);
      const parsedIdeas = cleanJSON(result);
      setIdeas(parsedIdeas);
      if (!isRetry) {
        setCurrentPhase(0);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleIdeaSelect = (idea) => {
    setSelectedIdea(idea);
    setCurrentPhase(1);
  };

  const handleSurveyChange = (field, value) => {
    setSurveyAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const handleFeedbackChange = (field, value) => {
    setFeedbackAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const submitSurvey = () => {
    setCurrentPhase(2);
    generatePlan();
  };

  const generatePlan = async () => {
    if (!selectedIdea) {
      setError('Select an idea before generating a plan.');
      return;
    }
    setLoading(true);
    try {
      const prompt = `
        Selected Idea: ${selectedIdea.title}
        Description: ${selectedIdea.description}
        User Requirements (Survey): ${JSON.stringify(surveyAnswers)}
      `;
      const result = await callGemini(apiKey, MODEL_SMART, prompt, SYSTEM_PROMPTS.planning);
      setProjectPlan(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const buildProject = async () => {
    if (!projectPlan) {
      setError('Generate a project plan first.');
      return;
    }
    setCurrentPhase(3);
    setLoading(true);
    try {
      const prompt = `Here is the approved plan:\n${projectPlan}\n\nBuild this now.`;
      const result = await callGemini(apiKey, MODEL_SMART, prompt, SYSTEM_PROMPTS.building);
      setGeneratedCode(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const debugProject = async () => {
    if (!generatedCode) {
      setError('Generate code before debugging.');
      return;
    }
    setCurrentPhase(4);
    setLoading(true);
    try {
      const prompt = `Here is the generated code:\n${generatedCode}\n\nReview and debug it.`;
      const result = await callGemini(apiKey, MODEL_SMART, prompt, SYSTEM_PROMPTS.debugging);
      setDebugReport(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const applyFixes = async () => {
    if (!debugReport) {
      setError('Run debugging before applying fixes.');
      return;
    }
    setCurrentPhase(5);
    setLoading(true);
    try {
      const prompt = `
      ORIGINAL CODE:
      ${generatedCode}

      BUG REPORT:
      ${debugReport}

      Apply these fixes and return the complete, polished code.
      `;
      const result = await callGemini(apiKey, MODEL_SMART, prompt, SYSTEM_PROMPTS.refining);
      setRefinedCode(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const generateDeployment = async () => {
    setCurrentPhase(6);
    setLoading(true);
    try {
      const codeToUse = refinedCode || generatedCode;
      const prompt = `Here is the final generated code:\n${codeToUse}\n\nGenerate a clear, professional README.md for this project.`;
      const result = await callGemini(apiKey, MODEL_SMART, prompt, SYSTEM_PROMPTS.deployment);
      setDeploymentGuide(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const finishProject = () => {
    setCurrentPhase(7);
  };

  const resetProject = () => {
    setIdeas([]);
    setSelectedIdea(null);
    setSurveyAnswers({});
    setProjectPlan('');
    setGeneratedCode('');
    setDebugReport('');
    setRefinedCode('');
    setDeploymentGuide('');
    setCurrentPhase(0);
  };

  const finalCode = extractCode(refinedCode || generatedCode);
  const finalReadme = extractCode(deploymentGuide);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <header className="sticky top-0 z-10 border-b bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-blue-600 p-2 text-white">
              <Cpu size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">
              Vibe Architect <span className="text-blue-600">AI</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="password"
                placeholder="Enter Gemini API Key"
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setSaveStatus('idle');
                }}
                className="w-48 rounded-md border px-3 py-1.5 pr-16 text-sm outline-none transition-all focus:w-64 focus:ring-2 focus:ring-blue-500"
              />
              {apiKey && (
                <button
                  type="button"
                  onClick={saveApiKey}
                  className="absolute right-1 top-1 rounded p-0.5 text-gray-400 transition-colors hover:text-blue-600"
                  title="Save to Cloud"
                >
                  {saveStatus === 'saving' ? (
                    <RefreshCw className="animate-spin" size={14} />
                  ) : saveStatus === 'saved' ? (
                    <Check className="text-green-500" size={14} />
                  ) : (
                    <Save size={14} />
                  )}
                </button>
              )}
            </div>
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1 text-xs text-green-600">
                <Cloud size={12} /> Saved
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-12">
        <aside className="space-y-2 lg:col-span-3">
          {phases.map((phase, idx) => (
            <StepCard
              key={phase.id}
              number={idx + 1}
              title={phase.title}
              icon={phase.icon}
              active={currentPhase === idx}
              completed={currentPhase > idx}
              onClick={() => {
                if (currentPhase > idx) setCurrentPhase(idx);
              }}
            />
          ))}
        </aside>

        <section className="min-h-[600px] rounded-xl border bg-white p-6 shadow-sm lg:col-span-9">
          {error && (
            <div className="mb-6 flex items-center gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              <AlertCircle size={20} />
              <p>{error}</p>
              <button type="button" onClick={() => setError(null)} className="ml-auto text-sm underline-offset-2 hover:underline">
                Dismiss
              </button>
            </div>
          )}

          {currentPhase === 0 && (
            <IdeationPanel
              modelLabel={MODEL_FAST}
              ideas={ideas}
              loading={loading}
              apiKey={apiKey}
              feedbackAnswers={feedbackAnswers}
              onFeedbackChange={handleFeedbackChange}
              onGenerateIdeas={generateIdeas}
              onIdeaSelect={handleIdeaSelect}
            />
          )}
          {currentPhase === 1 && (
            <TuningPanel
              selectedIdea={selectedIdea}
              surveyAnswers={surveyAnswers}
              onSurveyChange={handleSurveyChange}
              onSubmit={submitSurvey}
            />
          )}
          {currentPhase === 2 && (
            <PlanningPanel modelLabel={MODEL_SMART} projectPlan={projectPlan} loading={loading} onBuild={buildProject} />
          )}
          {currentPhase === 3 && (
            <BuildingPanel
              modelLabel={MODEL_SMART}
              generatedCode={generatedCode}
              loading={loading}
              onDebug={debugProject}
            />
          )}
          {currentPhase === 4 && (
            <DebuggingPanel modelLabel={MODEL_SMART} debugReport={debugReport} loading={loading} onApplyFixes={applyFixes} />
          )}
          {currentPhase === 5 && (
            <RefiningPanel refinedCode={refinedCode} loading={loading} onGenerateDeployment={generateDeployment} />
          )}
          {currentPhase === 6 && (
            <DeploymentPanel
              deploymentGuide={deploymentGuide}
              loading={loading}
              onGenerateGuide={generateDeployment}
              onFinish={finishProject}
            />
          )}
          {currentPhase === 7 && (
            <ExportPanel
              finalCode={finalCode}
              finalReadme={finalReadme}
              onDownloadCode={() => downloadFile('App.jsx', finalCode)}
              onDownloadReadme={() => downloadFile('README.md', finalReadme)}
              onReset={resetProject}
            />
          )}
        </section>
      </main>
    </div>
  );
};

export default App;

