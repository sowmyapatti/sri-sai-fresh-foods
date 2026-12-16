import { useRef, useState, type DragEvent, type ChangeEvent } from 'react';
import { UploadCloud } from 'lucide-react';

interface ImageDropzoneProps {
  value?: string;
  onChange: (dataUrl: string) => void;
  label?: string;
}

export function ImageDropzone({ value, onChange, label }: ImageDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className="space-y-1.5">
      {label && <p className="text-sm font-medium text-brown">{label}</p>}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed p-4 text-center transition-colors cursor-pointer ${
          isDragging
            ? 'border-orange bg-orange/10'
            : 'border-brown/25 bg-cream-light/50 hover:border-orange/60 hover:bg-cream-light'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {value ? (
          <div className="relative w-full aspect-4/3 overflow-hidden rounded-lg">
            <img src={value} alt="Preview" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-brown/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <UploadCloud className="h-6 w-6 mb-1" />
              <span className="text-xs font-semibold">Drop new image or click to replace</span>
            </div>
          </div>
        ) : (
          <div className="py-6 flex flex-col items-center text-brown-light">
            <UploadCloud className="h-8 w-8 text-orange mb-2" />
            <p className="text-xs font-semibold text-brown">
              Drag & drop image here, or click to browse
            </p>
            <p className="text-[11px] text-brown-light mt-0.5">PNG, JPG, WEBP</p>
          </div>
        )}
      </div>
    </div>
  );
}
