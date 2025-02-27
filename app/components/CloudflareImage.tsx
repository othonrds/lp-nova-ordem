'use client';

import { useState, useEffect } from 'react';

interface CloudflareImageProps {
  imageId: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

export default function CloudflareImage({
  imageId,
  alt,
  className = '',
  width,
  height
}: CloudflareImageProps) {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [currentUrl, setCurrentUrl] = useState<string>('');
  
  // Different URL formats to try
  const urlFormats = [
    `https://imagedelivery.net/${imageId}`,
    `https://imagedelivery.net/${imageId}/public`,
    `https://imagedelivery.net/${imageId}/logo`,
    `https://imagedelivery.net/${imageId}/logo/public`,
    `https://imagedelivery.net/${imageId}/sabioadv`,
    `https://imagedelivery.net/${imageId}/sabioadv/public`
  ];
  
  const [urlIndex, setUrlIndex] = useState(0);
  
  useEffect(() => {
    setCurrentUrl(urlFormats[urlIndex]);
  }, [urlIndex, urlFormats]);
  
  const handleError = () => {
    if (urlIndex < urlFormats.length - 1) {
      setUrlIndex(urlIndex + 1);
    } else {
      setStatus('error');
    }
  };
  
  const handleLoad = () => {
    setStatus('success');
  };
  
  return (
    <div className="relative">
      <img
        src={currentUrl}
        alt={alt}
        className={className}
        width={width}
        height={height}
        onError={handleError}
        onLoad={handleLoad}
      />
      {status === 'loading' && urlIndex < urlFormats.length - 1 && (
        <div className="absolute bottom-0 left-0 right-0 text-xs text-center bg-black/50 text-white p-1">
          Trying URL format {urlIndex + 1}/{urlFormats.length}...
        </div>
      )}
      {status === 'success' && (
        <div className="absolute bottom-0 left-0 right-0 text-xs text-center bg-green-500/50 text-white p-1">
          Success with format {urlIndex + 1}
        </div>
      )}
      {status === 'error' && (
        <div className="absolute bottom-0 left-0 right-0 text-xs text-center bg-red-500/50 text-white p-1">
          All formats failed
        </div>
      )}
    </div>
  );
} 