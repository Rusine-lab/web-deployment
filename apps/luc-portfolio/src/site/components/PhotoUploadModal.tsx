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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#252821]/75 dark:bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl rounded-sm bg-[#FAF8F3] dark:bg-[#252821] border border-[#DED6C8] dark:border-[#DED6C8]/20 overflow-hidden text-[#252821] dark:text-[#FAF8F3] shadow-[0_24px_60px_rgba(37,40,33,0.22)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            <div className="px-4 sm:px-6 py-4 border-b border-[#DED6C8] dark:border-[#DED6C8]/15 flex items-center justify-between gap-4">
              <div>
                <h2
                  id="photo-modal-title"
                  className="font-display text-2xl font-bold text-[#252821] dark:text-[#FAF8F3]"
                >
                  Upload Your 2–3 Personal Photos
                </h2>
                <p className="text-xs text-[#5B5F52] dark:text-[#CFC7B8]">
                  Replace any slot with your own photos from your device.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo uploader"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-sm border border-[#DED6C8] dark:border-[#383D32] text-[#252821] dark:text-[#FAF8F3] hover:border-[#A65B43] dark:hover:border-[#D47E63] hover:text-[#A65B43] dark:hover:text-[#D47E63] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 max-h-[70dvh] overflow-y-auto">
              {slots.map((slot) => (
                <div
                  key={slot.key}
                  className="rounded-sm border border-[#DED6C8] dark:border-[#DED6C8]/20 bg-[#F3EBDD] dark:bg-[#2C3028] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <img
                      src={photos[slot.key]}
                      alt={slot.label}
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 rounded-[2px] object-cover border border-[#DED6C8] dark:border-[#383D32] shrink-0 bg-[#FAF8F3] dark:bg-[#23261F]"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#252821] dark:text-[#FAF8F3] truncate">
                        {slot.label}
                      </div>
                      <div className="text-xs text-[#5B5F52] dark:text-[#A8A295] line-clamp-2 sm:truncate">
                        {slot.hint}
                      </div>
                    </div>
                  </div>

                  <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] sm:min-h-[38px] text-xs font-semibold text-[#252821] dark:text-[#FAF8F3] bg-[#FAF8F3] dark:bg-[#23261F] border border-[#DED6C8] dark:border-[#383D32] hover:bg-[#A65B43] dark:hover:bg-[#A65B43] hover:text-[#FAF8F3] hover:border-[#A65B43] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer">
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
                <p role="status" className="text-xs font-medium text-[#A65B43] dark:text-[#D47E63]">
                  {statusMessage}
                </p>
              )}
            </div>

            <div className="px-4 sm:px-6 py-4 border-t border-[#DED6C8] dark:border-[#DED6C8]/15 bg-[#F3EBDD] dark:bg-[#2C3028] flex items-center justify-between gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => {
                  onResetPhotos();
                  setStatusMessage('Restored default studio photography.');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] sm:min-h-[40px] text-xs font-medium text-[#4A4E43] dark:text-[#CFC7B8] hover:text-[#252821] dark:hover:text-[#FAF8F3] border border-[#DED6C8] dark:border-[#383D32] bg-[#FAF8F3] dark:bg-[#23261F] rounded-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Defaults</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-sm transition-colors cursor-pointer"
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
