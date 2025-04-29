"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import MuxPlayer from '@mux/mux-player-react';
import { trackEvent } from '@/utils/tracking';
import { getUserId } from '@/utils/userId';
import { CustomerTestimonials } from './components/CustomerTestimonials';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [showDelayedContent, setShowDelayedContent] = useState(false);
  const [hasTrackedPageView, setHasTrackedPageView] = useState(false);
  const [userId, setUserId] = useState<string>('');
  const pageLoadTime = useRef(Date.now());

  useEffect(() => {
    setMounted(true);
    pageLoadTime.current = Date.now();
    
    // Set the user ID
    setUserId(getUserId());
    
    // Track page view only once
    if (!hasTrackedPageView) {
      trackEvent('pageview');
      setHasTrackedPageView(true);
    }
    
    const timer = setTimeout(() => {
      setShowDelayedContent(true);
    }, 148000);
    
    return () => clearTimeout(timer);
  }, [hasTrackedPageView]);

  // Track VSL play with time to play
  const handleVSLPlay = () => {
    const timeToPlay = Date.now() - pageLoadTime.current;
    trackEvent('vsl_play', undefined, timeToPlay);
  };

  // Track AI video play
  const handleAIVideoPlay = () => {
    trackEvent('ai_video_play');
  };

  // Track button clicks with location
  const handleButtonClick = (location: string) => {
    trackEvent('button_click', location);
    window.open('http://plataforma.sabioadv.com.br/signup-vsl', '_blank');
  };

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
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-[#f5f5f0]">Veja como ativar sua </span>
            <span className="text-[#a3ff00]">IA personalizada</span>
            <span className="text-[#f5f5f0]"> agora </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-[#f5f5f0]">
            Diretamente no seu Whatsapp, atuando por áudio e texto:
          </p>
          
          <div className="relative w-full max-w-3xl mx-auto aspect-video mb-10 rounded-lg overflow-hidden">
            {/* Mux Video Player */}
            <MuxPlayer
              onPlay={handleVSLPlay}
              playbackId="BCjLhRAKaIhptc02w00qEZrfMvepc2w0002L6VWgH1fTuM00"
              metadataVideoTitle="SábioAdv Demo"
              metadata-viewer-user-id="visitor"
              primary-color="#ffffff"
              secondary-color="#000000"
              accent-color="#7bfe10"
              className="w-full h-full time-only-controls"
              poster="https://imagedelivery.net/xVIHcLAprA3z5a44SkpIlA/2ef2bdf6-83bc-4aa8-b5e5-36811c417900/public"
            />
          </div>
          
          {/* Call to action button - Only visible after delay */}
          {showDelayedContent && (
            <Button 
              className="bg-[#a3ff00] hover:bg-[#a3ff00]/80 text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              onClick={() => handleButtonClick('hero_section')}
            >
              Teste por 7 dias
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
                  onPlay={handleAIVideoPlay}
                  playbackId="omtSLIsqaD7X4ECy5vyo13MtBCdzP4HLsftBr6v7Qjs"
                  metadataVideoTitle="Mensagem da IA"
                  metadata-viewer-user-id="visitor"
                  primary-color="#ffffff"
                  secondary-color="#000000"
                  accent-color="#a3ff00"
                  className="w-full h-full time-only-controls"
                />
              </div>
              
              {/* Call to action button below video */}
              <div className="flex justify-center mt-8">
                <Button 
                  className="bg-[#a3ff00] hover:bg-[#a3ff00]/80 text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => handleButtonClick('below_ai_video')}
                >
                  Teste por 7 dias
                </Button>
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
                <video 
                  src="https://customer-ewz4jndi2iwx6p5r.cloudflarestream.com/34caaa1343c1d380c9cea4cc1d238f61/downloads/default.mp4"
                  className="w-full h-auto"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls={false}
                />
              </div>
              
              {/* Call to action button below video */}
              <div className="mt-8 text-center">
                <Button 
                  className="bg-[#a3ff00] hover:bg-[#a3ff00]/80 text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => handleButtonClick('crm_section')}
                >
                  Teste por 7 dias
                </Button>
              </div>
            </div>
          </section>

          {/* Customer Testimonials - Now part of delayed content */}
          <CustomerTestimonials />

          {/* FAQ Section */}
          <section className="py-16 px-4 md:px-8 lg:px-16 bg-black/90 animate-fade-in">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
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
                    A implementação é rápida e pode ser concluída em menos de 5 minutos. Após o cadastro algumas perguntas serão feitas sobre seu escritório e áreas de atuação.
                    E com base nisso seu assistente virtual estará pronto para atender seus clientes.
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
                
                {/* FAQ Item 6 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">A IA consegue atuar em qualquer área?</h3>
                  <p className="text-[#f5f5f0]">
                    Sim, nossa IA pode ser totalmente personalizada para qualquer área do direito.
                  </p>
                </div>
                
                {/* FAQ Item 7 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">A IA consegue consultar processos direto nos tribunais?</h3>
                  <p className="text-[#f5f5f0]">
                    Sim. Quando o cliente perguntar algo relativo ao andamento do processo, automaticamente nossa IA busca nos tribunais em tempo real através do CNJ cadastrado.
                  </p>
                </div>
                
                {/* FAQ Item 8 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">Posso otimizar meu assistente com o tempo?</h3>
                  <p className="text-[#f5f5f0]">
                    Com certeza! Na plataforma existe uma seção "Otimize sua IA" e lá você poderá explicar quais pontos precisam ser melhorados. Quanto mais você otimizar melhor ela ficará.
                  </p>
                </div>
                
                {/* FAQ Item 9 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">A IA consegue agendar automaticamente?</h3>
                  <p className="text-[#f5f5f0]">
                    Nossa IA é capaz de enviar um link para agendamento, como google ou calendly. Em breve teremos conexão automática com Google Agenda.
                  </p>
                </div>
                
                {/* FAQ Item 10 */}
                <div className="border border-[#a3ff00]/20 rounded-lg p-6 hover:border-[#a3ff00] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-[#a3ff00]">Como eu irei saber que um novo atendimento foi finalizado?</h3>
                  <p className="text-[#f5f5f0]">
                    Assim que nossa IA finaliza um atendimento, qualificando ou não o lead, você receberá no seu Whatsapp um resumo completo do atendimento para que o advogado especialista possa guiar o cliente para proxima etapa caso queira.
                  </p>
                </div>
              </div>
              
              {/* Call to action button below FAQ */}
              <div className="mt-12 text-center">
                <Button 
                  className="bg-[#a3ff00] hover:bg-[#a3ff00]/80 text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => handleButtonClick('faq_section')}
                >
                  Teste por 7 dias
                </Button>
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