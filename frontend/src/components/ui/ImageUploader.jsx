import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUploadCloud, FiX, FiImage } from 'react-icons/fi';
import { fileToCompressedDataURL, approxKB } from '../../utils/imageProcess';

export default function ImageUploader({
  value,
  onChange,
  label = 'Image',
  helper = 'PNG / JPG / WebP. Compressed automatically.',
  error,
  required = false,
}) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [meta, setMeta] = useState(null); // { name, kb }
  const [dragOver, setDragOver] = useState(false);

  async function handleFile(file) {
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await fileToCompressedDataURL(file);
      setMeta({ name: file.name, kb: approxKB(dataUrl) });
      onChange(dataUrl);
    } catch (err) {
      toast.error(err.message || 'Could not process image');
      onChange('');
      setMeta(null);
    } finally {
      setBusy(false);
    }
  }

  function clear() {
    onChange('');
    setMeta(null);
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <div>
      <label className="label">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>

      <AnimatePresence mode="wait">
        {!value ? (
          <motion.label
            key="empty"
            htmlFor={`image-${label}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              handleFile(e.dataTransfer.files?.[0]);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 cursor-pointer transition ${
              error
                ? 'border-red-300 bg-red-50/60'
                : dragOver
                ? 'border-primary bg-eco-mint'
                : 'border-eco-sage bg-white/60 hover:bg-eco-mint/50'
            }`}
          >
            <span className="grid place-items-center h-11 w-11 rounded-full bg-eco-mint text-eco-leaf text-xl">
              {busy ? (
                <span className="h-5 w-5 rounded-full border-2 border-eco-leaf/30 border-t-eco-leaf animate-spin" />
              ) : (
                <FiUploadCloud />
              )}
            </span>
            <div className="text-sm font-semibold text-eco-ink">
              {busy ? 'Processing…' : 'Click to choose or drag & drop'}
            </div>
            <div className="text-xs text-eco-muted">{helper}</div>
            <input
              ref={inputRef}
              id={`image-${label}`}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </motion.label>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="relative rounded-xl border border-eco-sage bg-white/70 p-3 flex gap-3 items-center"
          >
            <img
              src={value}
              alt="Selected preview"
              className="h-20 w-20 object-cover rounded-lg shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-eco-ink font-semibold text-sm truncate">
                <FiImage className="text-eco-leaf shrink-0" />
                <span className="truncate">{meta?.name || 'Selected image'}</span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                {meta?.kb != null && <span className="chip">{meta.kb} KB</span>}
                <span className="text-xs text-eco-muted">Ready to submit</span>
              </div>
            </div>
            <button
              type="button"
              onClick={clear}
              aria-label="Remove image"
              className="grid place-items-center h-9 w-9 rounded-full bg-eco-mint text-eco-leaf hover:bg-eco-sage transition"
            >
              <FiX />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
