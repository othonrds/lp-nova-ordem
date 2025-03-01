"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import MuxPlayer from '@mux/mux-player-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [showDelayedContent, setShowDelayedContent] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Set a 30-second timer to show the delayed content
    const timer = setTimeout(() => {
      setShowDelayedContent(true);
    }, 30000); // 30 seconds in milliseconds
    
    // Clear the timer if the component unmounts
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      {/* Hero Section - Visible Immediately */}
      <section className="flex flex-col items-center justify-center py-20 px-4 md:px-8 lg:px-16 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            {/* Using the exact Cloudflare image URL with smaller size */}
            <a href="/" className="flex items-center justify-center">
              <img 
                src="https://imagedelivery.net/xVIHcLAprA3z5a44SkpIlA/6ffba864-9e4d-407c-47dd-92faa7de6300/public" 
                alt="SábioAdv Logo" 
                className="h-16 w-auto"
              />
            </a>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-[#f5f5f0]">IA </span>
            <span className="text-[#a3ff00]">avançada</span>
            <span className="text-[#f5f5f0]"> para advogados </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-[#f5f5f0]">
            Atendimento automatizado direto no seu Whatsapp com áudio e texto! Veja como funciona:
          </p>
          
          <div className="relative w-full max-w-3xl mx-auto aspect-video mb-10 rounded-lg overflow-hidden">
            {/* Mux Video Player */}
            <MuxPlayer
              playbackId="j2dSPcyEX2OFUv01X5as8CJXx7qUJLDVPSjMstAnEuSc"
              metadataVideoTitle="SábioAdv Demo"
              metadata-viewer-user-id="visitor"
              primary-color="#ffffff"
              secondary-color="#000000"
              accent-color="#7bfe10"
              className="w-full h-full"
            />
          </div>
          
          {/* Call to action button - Only visible after delay */}
          {showDelayedContent && (
            <Button className="bg-[#a3ff00] hover:bg-[#8ce600] text-black text-lg px-8 py-6 rounded-md animate-fade-in">
              Teste por 7 dias!
            </Button>
          )}
        </div>
      </section>

      {/* Delayed Content - Only visible after 30 seconds */}
      {showDelayedContent && (
        <>
          {/* Images Section */}
          <section className="py-16 px-4 md:px-8 lg:px-16 bg-black/90 animate-fade-in">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                <span className="text-[#f5f5f0]">Veja o que somos </span> <span className="text-[#a3ff00]">capazes:</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                  <div key={i} className="aspect-square relative overflow-hidden rounded-lg bg-gray-900 border border-[#a3ff00]/20 hover:border-[#a3ff00] transition-all duration-300">
                    <div className="absolute inset-0 flex items-center justify-center text-[#a3ff00]">
                      <span className="text-sm">Imagem {i}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-4 md:px-8 lg:px-16 bg-black border-t border-[#a3ff00]/20 animate-fade-in">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0">
                <h2 className="text-2xl font-bold">
                  <span className="text-[#f5f5f0]">Sábio</span>
                  <span className="text-[#a3ff00]">Adv</span>
                </h2>
              </div>
              
              <div className="mt-6 md:mt-0 text-sm text-[#f5f5f0]/70">
                © 2025 SábioAdv. Todos os direitos reservados.
              </div>
            </div>
          </footer>
        </>
      )}
    </main>
  );
}