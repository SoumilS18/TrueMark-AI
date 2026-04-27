import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, File, CheckCircle2, Loader2, X, Shield } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface UploadPortalProps {
  onUploadComplete: (file: File) => void;
}

const UploadPortal: React.FC<UploadPortalProps> = ({ onUploadComplete }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
      simulateUpload(file);
    }
  }, []);

  const simulateUpload = (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          onUploadComplete(file);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [], 'video/*': [] },
    multiple: false,
    disabled: isUploading
  } as any);

  return (
    <div className="theme-card mb-8 border-dashed border-2 border-neutral-200 dark:border-neutral-800 hover:border-forest/50 dark:hover:border-volt/50 transition-all duration-500 p-12">
      <div {...getRootProps()} className="cursor-pointer flex flex-col items-center justify-center text-center group">
        <input {...getInputProps()} />
        
        <AnimatePresence mode="wait">
          {!isUploading && !uploadedFile ? (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center"
            >
              <div className={cn(
                "w-24 h-24 rounded-3xl bg-forest/5 dark:bg-volt/10 flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner border border-neutral-200 dark:border-neutral-800",
                isDragActive ? "scale-125 bg-forest/10 dark:bg-volt/20" : ""
              )}>
                <Upload className={cn("w-10 h-10 text-forest dark:text-volt", isDragActive && "animate-bounce")} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white uppercase tracking-tight">Ingest Official Media</h3>
              <p className="text-slate-grey dark:text-neutral-400 max-w-md text-sm font-medium mb-8">
                Drag and drop your high-resolution assets here for forensic tracking and protection.
              </p>
              <div className="flex gap-4">
                <div className="theme-btn-primary flex items-center gap-3">
                  <Shield size={20} />
                  Secure Upload
                </div>
                <div className="px-8 py-3 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 text-slate-grey dark:text-white font-bold uppercase tracking-widest hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95">
                  Browse Files
                </div>
              </div>
            </motion.div>
          ) : isUploading ? (
            <motion.div
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full max-w-xs"
            >
              <Loader2 className="w-12 h-12 text-forest dark:text-volt animate-spin mx-auto mb-4" />
              <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden mb-2">
                <motion.div 
                  className="h-full bg-forest dark:bg-volt" 
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-xs font-mono text-forest dark:text-volt font-bold uppercase tracking-widest">Analyzing Metadata... {uploadProgress}%</p>
            </motion.div>
          ) : (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-1 text-slate-900 dark:text-white uppercase tracking-tight">Asset Secured</h3>
              <p className="text-slate-grey dark:text-neutral-400 mb-4 text-sm font-medium">{uploadedFile?.name}</p>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setUploadedFile(null);
                }}
                className="text-xs text-slate-grey hover:text-forest dark:text-neutral-500 dark:hover:text-volt flex items-center gap-2 font-bold uppercase tracking-widest transition-colors"
              >
                <X size={14} /> Remove and upload another
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default UploadPortal;
