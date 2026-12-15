import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  className = '',
  aspectClassName = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative overflow-hidden border border-[#E3DACD] bg-[#F2ECE2] ${aspectClassName}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FAF7F2] via-[#F2ECE2] to-[#E8DFD1] p-8 text-center">
            <Sparkles className="h-7 w-7 text-[#B68938]" aria-hidden="true" />
            <p className="font-serif text-lg text-[#1C1917]">{alt}</p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1917]/20 via-transparent to-transparent"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 font-serif text-xs italic text-[#6B6259]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
