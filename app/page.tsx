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
            <span className="text-[#a3ff00]">personalizada</span>
            <span className="text-[#f5f5f0]"> para advogados </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-[#f5f5f0]">
            Veja como automatizar seu atendimento no Whatsapp com áudio e texto:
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
              className="w-full h-full no-controls"
              poster="https://imagedelivery.net/xVIHcLAprA3z5a44SkpIlA/2ef2bdf6-83bc-4aa8-b5e5-36811c417900/public"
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
          {/* Video Message Section - Replacing Audio Player */}
          <section className="py-16 px-4 md:px-8 lg:px-16 bg-black animate-fade-in">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                <span className="text-[#ffffff]">Nossa IA tem um recado pra você:</span>
              </h2>
              
              <div className="relative w-full max-w-md mx-auto aspect-[9/16] mb-6 rounded-lg overflow-hidden shadow-lg shadow-[#a3ff00]/20">
                <MuxPlayer
                  playbackId="omtSLIsqaD7X4ECy5vyo13MtBCdzP4HLsftBr6v7Qjs"
                  metadataVideoTitle="Mensagem da IA"
                  metadata-viewer-user-id="visitor"
                  primary-color="#ffffff"
                  secondary-color="#000000"
                  accent-color="#a3ff00"
                  className="w-full h-full no-controls"
                />
              </div>
            </div>
          </section>

          {/* CRM Automatizado Section */}
          <section className="py-16 px-4 md:px-8 lg:px-16 bg-black animate-fade-in">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                <span className="text-[#ffffff]">Gerencie seu atendimento com nosso CRM Automatizado</span>
              </h2>
              <div className="rounded-lg overflow-hidden border border-[#a3ff00]/20">
                <img 
                  src="https://imagedelivery.net/xVIHcLAprA3z5a44SkpIlA/2d0a667f-faf0-4574-8320-818a5c500700/public" 
                  alt="CRM Automatizado" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 px-4 md:px-8 lg:px-16 bg-black/90 animate-fade-in">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                <span className="text-[#f5f5f0]">Perguntas </span> <span className="text-[#f5f5f0]">Frequentes</span>
              </h2>
              
              <div className="space-y-6">
                {/* FAQ Item 1 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">Como funciona o atendimento automatizado?</h3>
                  <p className="text-[#f5f5f0]">
                    Nosso sistema utiliza inteligência artificial avançada para responder dúvidas dos seus clientes via WhatsApp, 
                    tanto por texto quanto por áudio. A IA é treinada com informações do seu escritório e área de atuação.
                  </p>
                </div>
                
                {/* FAQ Item 2 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">Quanto tempo leva para implementar?</h3>
                  <p className="text-[#f5f5f0]">
                    A implementação é rápida e pode ser concluída em até 48 horas após o fornecimento das informações necessárias 
                    sobre seu escritório e áreas de atuação.
                  </p>
                </div>
                
                {/* FAQ Item 3 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">A IA consegue entender qualquer pergunta?</h3>
                  <p className="text-[#f5f5f0]">
                    Nossa IA é treinada para compreender e responder perguntas relacionadas à sua área de atuação. 
                    Para casos mais complexos, ela encaminha o atendimento para um advogado humano da sua equipe.
                  </p>
                </div>
                
                {/* FAQ Item 4 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">Como o sistema registra os atendimentos?</h3>
                  <p className="text-[#f5f5f0]">
                    Todos os atendimentos são registrados em nosso CRM automatizado, permitindo que você acompanhe o histórico 
                    de conversas, status dos atendimentos e dados dos clientes em um único lugar.
                  </p>
                </div>
                
                {/* FAQ Item 5 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">Posso personalizar as respostas da IA?</h3>
                  <p className="text-[#f5f5f0]">
                    Sim, você pode personalizar o tom, estilo e conteúdo das respostas para que se alinhem à identidade do seu 
                    escritório. A IA pode ser ajustada conforme suas preferências e necessidades específicas.
                  </p>
                </div>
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