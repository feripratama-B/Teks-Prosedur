import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export default function MediaFrame({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`overflow-hidden rounded-xl border border-slate-200 bg-white ${className}`}>
      <div className={`relative w-full overflow-hidden bg-slate-100 ${aspectClass}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 p-6 text-center text-slate-600">
            <ImageOff className="h-8 w-8 text-slate-400" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-700">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
