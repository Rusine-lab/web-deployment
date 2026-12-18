import { ChangeEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { CustomPhotos } from '../data/portfolioData';

interface PhotoUploadModalProps {
  isOpen: boolean;
  photos: CustomPhotos;
  onClose: () => void;
  onUpdatePhotos: (updated: CustomPhotos) => void;
  onResetPhotos: () => void;
}

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('Could not read image'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(file);
  });
}

export function PhotoUploadModal({
  isOpen,
  photos,
  onClose,
  onUpdatePhotos,
  onResetPhotos,
}: PhotoUploadModalProps) {
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleFileChange = async (
    slot: keyof CustomPhotos,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      onUpdatePhotos({ ...photos, [slot]: compressed });
      setStatusMessage('Photo updated across your portfolio.');
      setTimeout(() => setStatusMessage(''), 2500);
    } catch {
      setStatusMessage('Please select a valid JPG, PNG, or WebP image.');
    }
  };

  const slots: Array<{ key: keyof CustomPhotos; label: string; hint: string }> = [
    {
      key: 'heroPhoto',
      label: 'Photo 1 · Hero & Studio Portrait',
      hint: 'Shown in the Hero portrait card and About studio section.',
    },
    {
      key: 'aboutPortrait',
      label: 'Photo 2 · Basketball Court Photo',
      hint: 'Shown on your dedicated Hobbies page.',
    },
    {
      key: 'lifestylePhoto',
      label: 'Photo 3 · Drums / Rhythm Photo',
      hint: 'Shown on your dedicated Hobbies page.',
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121311]/75 dark:bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl rounded-[2px] bg-[#FFFFFF] dark:bg-[#151715] border border-[#E4E4DF] dark:border-[#262824] overflow-hidden text-[#121311] dark:text-[#F4F4F0] shadow-[0_24px_60px_rgba(0,0,0,0.22)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            <div className="px-4 sm:px-6 py-4 border-b border-[#E4E4DF] dark:border-[#262824] flex items-center justify-between gap-4">
              <div>
                <h2
                  id="photo-modal-title"
                  className="font-display text-xl font-bold text-[#121311] dark:text-[#F4F4F0]"
                >
                  Customize Portfolio Photos
                </h2>
                <p className="text-xs text-[#5A5B56] dark:text-[#A6A69E]">
                  Swap any portrait or hobby photo from your device.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo uploader"
                className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[#E4E4DF] dark:border-[#262824] text-[#121311] dark:text-[#F4F4F0] hover:border-[#D9381E] dark:hover:border-[#EE4B2F] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 max-h-[70dvh] overflow-y-auto">
              {slots.map((slot) => (
                <div
                  key={slot.key}
                  className="rounded-[2px] border border-[#E4E4DF] dark:border-[#262824] bg-[#F6F6F3] dark:bg-[#0D0E0D] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <img
                      src={photos[slot.key]}
                      alt={slot.label}
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 rounded-[2px] object-cover border border-[#E4E4DF] dark:border-[#262824] shrink-0 bg-[#FFFFFF] dark:bg-[#151715]"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#121311] dark:text-[#F4F4F0] truncate">
                        {slot.label}
                      </div>
                      <div className="text-xs text-[#5A5B56] dark:text-[#A6A69E] line-clamp-2 sm:truncate">
                        {slot.hint}
                      </div>
                    </div>
                  </div>

                  <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs font-semibold text-[#121311] dark:text-[#F4F4F0] bg-[#FFFFFF] dark:bg-[#151715] border border-[#E4E4DF] dark:border-[#262824] hover:bg-[#D9381E] dark:hover:bg-[#EE4B2F] hover:text-white hover:border-transparent rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(slot.key, e)}
                      className="sr-only"
                    />
                  </label>
                </div>
              ))}

              {statusMessage && (
                <p role="status" className="text-xs font-medium text-[#D9381E] dark:text-[#EE4B2F]">
                  {statusMessage}
                </p>
              )}
            </div>

            <div className="px-4 sm:px-6 py-4 border-t border-[#E4E4DF] dark:border-[#262824] bg-[#F6F6F3] dark:bg-[#0D0E0D] flex items-center justify-between gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => {
                  onResetPhotos();
                  setStatusMessage('Restored default studio photography.');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs font-medium text-[#5A5B56] dark:text-[#A6A69E] hover:text-[#121311] dark:hover:text-[#F4F4F0] border border-[#E4E4DF] dark:border-[#262824] bg-[#FFFFFF] dark:bg-[#151715] rounded-[2px] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Defaults</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-[#D9381E] hover:bg-[#B82D17] dark:bg-[#EE4B2F] rounded-[2px] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
