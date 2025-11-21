import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, Loader2, CheckCircle2 } from "lucide-react";

export function UploadDemo() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (file: File) => {
    setFile(file);
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setIsComplete(true);
      }, 3000);
    }, 500);
  };

  return (
    <section className="py-32 bg-zinc-950 relative">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_70%)]" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Create Your Masterpiece
          </h2>
          <p className="text-gray-400 text-lg">
            Upload your selfie and watch the magic happen in real-time.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div 
            className={`relative aspect-[4/3] rounded-3xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center overflow-hidden
              ${isDragging 
                ? "border-accent bg-accent/5 scale-105 shadow-[0_0_30px_rgba(99,102,241,0.2)]" 
                : "border-white/10 bg-white/5 hover:border-white/20"
              }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <AnimatePresence mode="wait">
              {!file ? (
                <motion.div 
                  key="upload"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center p-8"
                >
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 ring-1 ring-white/10">
                    <Upload className="w-8 h-8 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-medium text-white mb-2">Upload your photo</h3>
                  <p className="text-sm text-gray-400 mb-6">Drag and drop or click to browse</p>
                  <button className="px-6 py-2.5 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition-colors text-sm">
                    Select File
                  </button>
                </motion.div>
              ) : isProcessing ? (
                <motion.div
                  key="processing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute inset-0 border-4 border-white/10 rounded-full" />
                    <div className="absolute inset-0 border-4 border-accent rounded-full border-t-transparent animate-spin" />
                    <Loader2 className="absolute inset-0 m-auto w-8 h-8 text-accent animate-pulse" />
                  </div>
                  <h3 className="text-xl font-medium text-white animate-pulse">Analyzing features...</h3>
                </motion.div>
              ) : isComplete ? (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative w-full h-full"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=60" 
                    alt="Uploaded" 
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4 ring-1 ring-green-500/50">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">Ready to Transform</h3>
                    <button 
                      onClick={() => { setFile(null); setIsComplete(false); }}
                      className="mt-4 text-sm text-gray-300 hover:text-white underline"
                    >
                      Start Over
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative w-full h-full group"
                >
                  <img 
                    src={URL.createObjectURL(file)} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                  <button 
                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleFile(file); }}
                      className="w-full py-3 rounded-xl bg-accent text-white font-medium hover:bg-accent/90 transition-colors shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                    >
                      Generate Avatar
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span>High Resolution</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span>Privacy Protected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span>Fast Generation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
