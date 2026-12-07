'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { isValidImageUrl } from '@/lib/image-url';

type PackageHeroImageProps = {
  imageUrl: string | null;
  firmName: string;
  heading?: string;
};

export default function PackageHeroImage({ imageUrl, firmName, heading }: PackageHeroImageProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const shouldShowImage = useMemo(() => Boolean(imageUrl) && isValidImageUrl(imageUrl) && !hasImageError, [hasImageError, imageUrl]);
  const displayHeading = heading ?? firmName;

  return (
    <div className={`relative h-[220px] w-full ${shouldShowImage ? '' : 'bg-[#1B4332]'}`}>
      {shouldShowImage ? (
        <>
          <Image
            src={imageUrl!}
            alt={`${displayHeading} — Singapore interior design`}
            fill={true}
            priority={true}
            className="object-cover"
            onError={() => setHasImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        </>
      ) : null}
      <h1 className="absolute bottom-4 left-4 right-4 font-[family-name:var(--font-bricolage-grotesque)] text-xl font-bold leading-tight text-white sm:text-2xl">
        {displayHeading}
      </h1>
    </div>
  );
}
