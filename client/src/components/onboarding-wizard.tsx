import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, Sparkles, Check, ArrowRight, Wand2 } from "lucide-react";
import { useOnboarding } from "@/context/onboarding-context";
import { Button } from "@/components/ui/button";
import cyberpunkImg from "@assets/generated_images/cyberpunk_style_avatar_portrait.png";
import oilImg from "@assets/generated_images/renaissance_oil_painting_style_avatar.png";
import animeImg from "@assets/generated_images/anime_style_avatar_portrait.png";

const steps = [
  { id: 1, title: "Upload Reality", subtitle: "Begin your transformation" },
  { id: 2, title: "Select Aesthetic", subtitle: "Define your new identity" },
  { id: 3, title: "Synthesizing", subtitle: "AI magic in progress" },
  { id: 4, title: "Identity Reborn", subtitle: "Your avatar is ready" },
];

const styles = [
  { id: "cyberpunk", name: "Cyberpunk", img: cyberpunkImg },
  { id: "oil", name: "Renaissance", img: oilImg },
  { id: "anime", name: "Anime", img: animeImg },
];

export function OnboardingWizard() {
  const { isOpen, closeOnboarding } = useOnboarding();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setSelectedStyle(null);
      setUploadProgress(0);
      setIsProcessing(false);
    }
  }, [isOpen]);

  // Simulate upload
  const handleUpload = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => setCurrentStep(2), 500);
      }
    }, 50);
  };

  // Simulate processing
  const handleProcess = () => {
    setCurrentStep(3);
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep(4);
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeOnboarding}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-black/40 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Animated Border Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
            
            {/* Close Button */}
            <button
              onClick={closeOnboarding}
              className="absolute top-6 right-6 p-2 text-white/40 hover:text-white transition-colors z-50"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col md:flex-row h-[600px]">
              {/* Sidebar / Progress */}
              <div className="w-full md:w-1/3 bg-white/5 border-r border-white/5 p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
                
                <div>
                  <h3 className="text-xl font-serif font-bold text-white mb-8 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-accent" />
                    AvatarGen
                  </h3>
                  
                  <div className="space-y-8 relative z-10">
                    {steps.map((step, i) => (
                      <div key={step.id} className="flex gap-4 relative">
                        {/* Connecting Line */}
                        {i < steps.length - 1 && (
                          <div className="absolute left-[15px] top-8 bottom-[-32px] w-[1px] bg-white/10" />
                        )}
                        
                        <div className="relative">
                          <div
                            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 ${
                              currentStep > step.id
                                ? "bg-accent border-accent text-white"
                                : currentStep === step.id
                                ? "bg-white/10 border-white text-white"
                                : "border-white/10 text-white/30"
                            }`}
                          >
                            {currentStep > step.id ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <span className="text-xs font-mono">{step.id}</span>
                            )}
                          </div>
                          {currentStep === step.id && (
                            <motion.div
                              layoutId="activeStepGlow"
                              className="absolute inset-0 bg-accent/50 blur-lg rounded-full -z-10"
                            />
                          )}
                        </div>
                        
                        <div className={`transition-colors duration-300 ${currentStep === step.id ? "opacity-100" : "opacity-40"}`}>
                          <h4 className="text-sm font-bold text-white">{step.title}</h4>
                          <p className="text-xs text-gray-400">{step.subtitle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-gray-500 font-mono">
                  SESSION ID: {Math.random().toString(36).substring(7).toUpperCase()}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 p-8 md:p-12 relative flex flex-col items-center justify-center bg-black/20">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="w-full max-w-md text-center"
                    >
                      <h2 className="text-3xl font-serif font-bold text-white mb-2">Upload Reality</h2>
                      <p className="text-gray-400 mb-8">Drop your photo to begin the scanning process.</p>
                      
                      <div
                        onClick={handleUpload}
                        className="group relative aspect-video rounded-2xl border-2 border-dashed border-white/20 hover:border-accent hover:bg-accent/5 transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden"
                      >
                        {uploadProgress > 0 ? (
                          <div className="w-full max-w-[200px] space-y-2">
                             <div className="flex justify-between text-xs text-white/60">
                               <span>Scanning biometrics...</span>
                               <span>{uploadProgress}%</span>
                             </div>
                             <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                               <motion.div
                                 className="h-full bg-accent"
                                 initial={{ width: 0 }}
                                 animate={{ width: `${uploadProgress}%` }}
                               />
                             </div>
                          </div>
                        ) : (
                          <>
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                              <Upload className="w-8 h-8 text-white/60 group-hover:text-white" />
                            </div>
                            <p className="text-sm text-white/60">Click or drag file here</p>
                          </>
                        )}
                        
                        {/* Scanning Effect */}
                        <motion.div
                          animate={{ top: ["0%", "100%", "0%"] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          className="absolute left-0 right-0 h-[2px] bg-accent/50 shadow-[0_0_20px_rgba(99,102,241,0.5)] pointer-events-none"
                        />
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="w-full max-w-lg"
                    >
                      <div className="text-center mb-8">
                        <h2 className="text-3xl font-serif font-bold text-white mb-2">Select Aesthetic</h2>
                        <p className="text-gray-400">Choose the visual language for your new identity.</p>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-8">
                        {styles.map((style) => (
                          <div
                            key={style.id}
                            onClick={() => setSelectedStyle(style.id)}
                            className={`relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                              selectedStyle === style.id ? "border-accent scale-105 shadow-[0_0_30px_rgba(99,102,241,0.3)]" : "border-transparent hover:border-white/20"
                            }`}
                          >
                            <img src={style.img} alt={style.name} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-3">
                              <span className="text-xs font-bold text-white">{style.name}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <Button
                        onClick={handleProcess}
                        disabled={!selectedStyle}
                        className="w-full h-12 bg-white text-black hover:bg-gray-200 rounded-full font-bold disabled:opacity-50"
                      >
                        Generate Avatar <Wand2 className="ml-2 w-4 h-4" />
                      </Button>
                    </motion.div>
                  )}

                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center"
                    >
                      <div className="relative w-32 h-32 mx-auto mb-8">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 rounded-full border-b-2 border-accent"
                        />
                        <motion.div
                          animate={{ rotate: -360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-4 rounded-full border-t-2 border-cyan-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Sparkles className="w-8 h-8 text-white animate-pulse" />
                        </div>
                      </div>
                      <h2 className="text-2xl font-serif font-bold text-white mb-2">Synthesizing Reality</h2>
                      <p className="text-gray-400 font-mono text-sm animate-pulse">
                        Applying neural style transfer... <br />
                        Refining facial geometry... <br />
                        Rendering lighting pass...
                      </p>
                    </motion.div>
                  )}

                  {currentStep === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center w-full"
                    >
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="relative w-64 h-64 mx-auto mb-8 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(99,102,241,0.4)] ring-1 ring-white/20">
                          <img src={cyberpunkImg} alt="Result" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 border-4 border-white/10 rounded-2xl" />
                        </div>
                        
                        <h2 className="text-3xl font-serif font-bold text-white mb-4">Identity Reborn</h2>
                        <div className="flex gap-4 justify-center">
                          <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10" onClick={closeOnboarding}>
                            Close
                          </Button>
                          <Button className="rounded-full bg-white text-black hover:bg-gray-200">
                            Download HD <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
