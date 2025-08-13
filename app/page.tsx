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
    }, 300000);
    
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
    window.open('https://chk.eduzz.com/Q9N5G1QZ01', '_blank');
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
                src="https://imagedelivery.net/xVIHcLAprA3z5a44SkpIlA/3b706e9d-562a-4e7f-2e94-c48604287400/public" 
                alt="A Nova Ordem dos Advogados Logo" 
                className="h-36 md:h-52 lg:h-72 w-auto"
              />
            </a>
          </div>
          <h2 className="text-xl md:text-2xl mb-8 text-[#D4AF37]">
            Assista abaixo e entenda como fazer parte desse movimento:
          </h2>
          
          <div className="relative w-full max-w-4xl mx-auto mb-10 rounded-lg overflow-hidden border-4 border-[#D4AF37]/40 shadow-xl shadow-[#D4AF37]/30" style={{ height: '450px' }}>
            {/* Mux Video Player */}
            <MuxPlayer
              onPlay={handleVSLPlay}
              playbackId="JZ3B7IEUSkqtv1lZno6sWcwgV4IM8cVgAk9QFaWxdnE"
              metadataVideoTitle="SábioAdv Demo"
              metadata-viewer-user-id="visitor"
              primary-color="#ffffff"
              secondary-color="#000000"
              accent-color="#D4AF37"
              className="w-full h-full time-only-controls"
              poster="https://imagedelivery.net/xVIHcLAprA3z5a44SkpIlA/6e5a8089-14e4-4a35-49a1-7716fd8abd00/public"
            />
          </div>
          
          {/* Call to action button - Only visible after delay */}
          {showDelayedContent && (
            <Button 
              className="bg-[#D4AF37] hover:bg-[#B8860B] text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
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
          {/* Topics Section */}
          <section className="py-16 px-4 md:px-8 lg:px-16 bg-black animate-fade-in">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                <span className="text-[#D4AF37]">Tópicos Principais da Nova Ordem dos Advogados</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Tópico 1 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-white">1. A Verdade Oculta sobre o Mercado Jurídico</h3>
                  <p className="text-[#D4AF37] text-sm">
                    Por que a advocacia atual favorece "jogadores" e não apenas técnicos. O erro de operar no tabuleiro antigo.
                  </p>
                </div>
                
                {/* Tópico 2 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-white">2. O Núcleo de 20% das Ações que Geram 80% dos Resultados</h3>
                  <p className="text-[#D4AF37] text-sm">
                    Foco nas engrenagens: Google Ads, Meta Ads e Landing Pages de alta conversão. Integração com remarketing inteligente.
                  </p>
                </div>
                
                {/* Tópico 3 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-white">3. Marketing Jurídico Sustentado por Caixa Imediato</h3>
                  <p className="text-[#D4AF37] text-sm">
                    Mapeamento de 60+ teses jurídicas validadas para gerar lucro antes da sentença. Estratégias para previsibilidade e escala.
                  </p>
                </div>
                
                {/* Tópico 4 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-white">4. O Script de 4 Etapas para Anúncios Irresistíveis</h3>
                  <p className="text-[#D4AF37] text-sm">
                    Transformando qualquer tese em produto jurídico de alta conversão.
                  </p>
                </div>
                
                {/* Tópico 5 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-white">5. Venda de Soluções Completas e Teses Casadas</h3>
                  <p className="text-[#D4AF37] text-sm">
                    Estratégia para multiplicar contratos no mesmo atendimento. Exemplos práticos: família e trabalhista.
                  </p>
                </div>
                
                {/* Tópico 6 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-white">6. Visão Sistêmica e Aumento do Valor por Cliente</h3>
                  <p className="text-[#D4AF37] text-sm">
                    Como elevar honorários e reduzir dependência de volume de processos.
                  </p>
                </div>
                
                {/* Tópico 7 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-white">7. Uso Estratégico de Inteligência Artificial</h3>
                  <p className="text-[#D4AF37] text-sm">
                    Pilar 1 – Produção Jurídica Inteligente: peças prontas, jurisprudência, estratégia e análise documental. Pilar 2 – Atendimento Automatizado no WhatsApp.
                  </p>
                </div>
                
                {/* Tópico 8 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-white">8. Domínio do Novo Jogo</h3>
                  <p className="text-[#D4AF37] text-sm">
                    Mentalidade e posicionamento para não ser engolido pelo mercado.
                  </p>
                </div>
              </div>
              
              {/* Call to action button below topics */}
              <div className="flex justify-center mt-12">
                <Button 
                  className="bg-[#D4AF37] hover:bg-[#B8860B] text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => handleButtonClick('topics_section')}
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
                <span className="text-[#D4AF37]">FAQ – Nova Ordem dos Advogados</span>
              </h2>
              
              <div className="space-y-6">
                {/* FAQ Item 1 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">O que é a Nova Ordem dos Advogados?</h3>
                  <p className="text-[#D4AF37]">
                    A Nova Ordem é um treinamento estratégico que revela o verdadeiro tabuleiro do mercado jurídico, mostrando como funciona um funil de sucesso inevitável que os escritórios mais lucrativos já utilizam — e que a maioria desconhece. O objetivo é corrigir erros invisíveis que fazem advogados deixarem muito dinheiro na mesa e guiá-los para uma operação lucrativa, previsível e escalável.
                  </p>
                </div>
                
                {/* FAQ Item 2 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">Para quem é indicado?</h3>
                  <p className="text-[#D4AF37]">
                    Para advogados(as) que estão cansados de depender de indicações, lidar com honorários baixos e ver colegas medianos dominarem o mercado. É para quem quer visão sistêmica, clareza e estratégia para aumentar o valor de cada cliente e destravar crescimento.
                  </p>
                </div>
                
                {/* FAQ Item 3 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">Preciso saber criar anúncios ou landing pages?</h3>
                  <p className="text-[#D4AF37]">
                    Não. Este não é um curso técnico para você "colocar a mão na massa" em anúncios ou design. É um método para enxergar e dominar o sistema como um todo — de forma que você saiba exatamente quais peças do funil contratar, delegar e medir, sem desperdiçar tempo e dinheiro.
                  </p>
                </div>
                
                {/* FAQ Item 4 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">Quais resultados posso esperar?</h3>
                  <p className="text-[#D4AF37]">
                    • Aumentar o ticket médio sem depender de mais clientes.<br/>
                    • Multiplicar contratos a partir de um único atendimento.<br/>
                    • Ter previsibilidade de caixa.<br/>
                    • Parar de desperdiçar oportunidades por falta de visão estratégica.
                  </p>
                </div>
                
                {/* FAQ Item 5 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">O que vou aprender exatamente?</h3>
                  <p className="text-[#D4AF37]">
                    • Como funciona o funil jurídico de sucesso inevitável.<br/>
                    • Quais são as engrenagens essenciais e como elas se conectam.<br/>
                    • Quais erros mais fazem advogados perder dinheiro e clientes — e como eliminá-los.<br/>
                    • Como vender soluções completas em vez de processos isolados.<br/>
                    • Como identificar e ativar oportunidades ocultas em cada atendimento.<br/>
                    • Como integrar Inteligência Artificial para acelerar e potencializar resultados.
                  </p>
                </div>
                
                {/* FAQ Item 6 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">Como funciona a parte de Inteligência Artificial?</h3>
                  <p className="text-[#D4AF37]">
                    Você vai entender onde e como aplicar IA nos dois pilares mais lucrativos de um escritório:<br/><br/>
                    <strong>Produção Jurídica Inteligente:</strong> peças, jurisprudência, análise de documentos e estratégia de caso em minutos.<br/><br/>
                    <strong>Atendimento Automatizado no WhatsApp:</strong> IA que entende áudios, responde por voz, agenda sozinha, fecha contratos e mantém o cliente atualizado.
                  </p>
                </div>
                
                {/* FAQ Item 7 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">Tenho pouco tempo no dia, consigo acompanhar?</h3>
                  <p className="text-[#D4AF37]">
                    Sim. As aulas são curtas, objetivas e estratégicas. Você aprende e já aplica a visão no seu escritório, sem precisar virar especialista técnico em marketing.
                  </p>
                </div>
                
                {/* FAQ Item 8 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">Como funciona a garantia de 7 dias?</h3>
                  <p className="text-[#D4AF37]">
                    Você tem 7 dias de garantia incondicional. Se dentro desse período achar que a Nova Ordem não é para você, basta enviar um e-mail e devolvemos 100% do valor investido — sem perguntas, sem burocracia.
                  </p>
                </div>
                
                {/* FAQ Item 9 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">Como recebo o acesso?</h3>
                  <p className="text-[#D4AF37]">
                    Após a confirmação do pagamento, você recebe seu login e senha para a área de membros e pode começar imediatamente.
                  </p>
                </div>
                
                {/* FAQ Item 10 */}
                <div className="border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-3 text-white">Vou ter suporte para dúvidas?</h3>
                  <p className="text-[#D4AF37]">
                    Sim. Nosso time estará disponível para esclarecer dúvidas e garantir que você consiga colocar em prática a visão estratégica no seu escritório.
                  </p>
                </div>
              </div>
              
              {/* Call to action button below FAQ */}
              <div className="mt-12 text-center">
                <Button 
                  className="bg-[#D4AF37] hover:bg-[#B8860B] text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => handleButtonClick('faq_section')}
                >
                  Teste por 7 dias
                </Button>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-4 md:px-8 lg:px-16 bg-black border-t border-[#D4AF37]/20 animate-fade-in">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0">
                <h2 className="text-2xl font-bold">
                  <span className="text-[#D4AF37]">Nova Ordem dos Advogados</span>
                </h2>
              </div>
              
              <div className="mt-6 md:mt-0 text-sm text-[#D4AF37]/70">
                © 2025 Nova Ordem dos Advogados. Todos os direitos reservados.
              </div>
            </div>
          </footer>
        </>
      )}
    </main>
  );
}