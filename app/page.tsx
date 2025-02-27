"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      {/* Hero Section */}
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
            Atuação no pré e pós venda do seu esritório. Veja como funciona:
          </p>
          
          <div className="relative w-full max-w-3xl mx-auto aspect-video mb-10 bg-gray-900 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <Button className="bg-[#a3ff00] hover:bg-[#8ce600] text-black rounded-full w-16 h-16 flex items-center justify-center">
                <Play size={24} />
              </Button>
            </div>
            {/* Video placeholder */}
            <div className="absolute inset-0 border border-[#a3ff00]/20 rounded-lg"></div>
          </div>
          
          <Button className="bg-[#a3ff00] hover:bg-[#8ce600] text-black text-lg px-8 py-6 rounded-md">
            Comece Agora
          </Button>
        </div>
      </section>

      {/* Images Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-black/90">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="text-[#f5f5f0]">Veja o somos </span> <span className="text-[#a3ff00]">capazes:</span>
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
      <footer className="py-12 px-4 md:px-8 lg:px-16 bg-black border-t border-[#a3ff00]/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold">
              <span className="text-[#f5f5f0]">Sábio</span>
              <span className="text-[#a3ff00]">Adv</span>
            </h2>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-[#f5f5f0]">
            <a href="#" className="hover:text-[#a3ff00] transition-colors">Sobre</a>
            <a href="#" className="hover:text-[#a3ff00] transition-colors">Serviços</a>
            <a href="#" className="hover:text-[#a3ff00] transition-colors">Portfólio</a>
            <a href="#" className="hover:text-[#a3ff00] transition-colors">Contato</a>
          </div>
          
          <div className="mt-6 md:mt-0 text-sm text-[#f5f5f0]/70">
            © 2025 SábioAdv. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </main>
  );
}