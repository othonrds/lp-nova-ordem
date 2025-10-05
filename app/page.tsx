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
          {/* Modules Section */}
          <section className="py-16 px-4 md:px-8 lg:px-16 bg-black animate-fade-in">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                <span className="text-[#D4AF37]">⚖️ DOMINE O JOGO ANTES QUE OS OUTROS ENTENDAM AS REGRAS</span>
              </h2>
              
              <div className="space-y-8">
                {/* Module 1 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">🚀 O Funil de 3 Peças</h3>
                  <p className="text-[#D4AF37]">
                    A estrutura validada por mais de 4.000 advogados que captam clientes todos os dias — sem depender de indicação, sem quebrar o código de ética e sem gastar fortunas em anúncios.
                    <br/><br/>
                    Se o seu escritório ainda vive de sorte, você está jogando no modo difícil.
                  </p>
                </div>
                
                {/* Module 2 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">💼 60+ Teses de Caixa Rápido</h3>
                  <p className="text-[#D4AF37]">
                    Teses jurídicas prontas para gerar lucro antes da sentença — testadas, validadas e replicáveis.
                    <br/><br/>
                    Enquanto uns esperam a decisão, outros já estão faturando.
                  </p>
                </div>
                
                {/* Module 3 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">🧩 O Script de 4 Etapas</h3>
                  <p className="text-[#D4AF37]">
                    O método que aumentou em até 77% a conversão de escritórios tradicionais — natural, leve e impossível de ignorar.
                    <br/><br/>
                    Não é sobre falar mais. É sobre conduzir melhor.
                  </p>
                </div>
                
                {/* Module 4 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">🔒 A Estratégia Velada das Teses Casadas</h3>
                  <p className="text-[#D4AF37]">
                    A fórmula usada pelos escritórios que triplicaram o valor médio de honorários.
                    <br/><br/>
                    Uma tese convence. Duas, casadas com estratégia, transformam o faturamento.
                  </p>
                </div>
                
                {/* Module 5 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">🧠 A Mentalidade Comercial do Advogado Moderno</h3>
                  <p className="text-[#D4AF37]">
                    Vender com ética é obrigação profissional. Entenda por que os advogados que dominam essa mentalidade estão anos à frente do mercado.
                    <br/><br/>
                    Ética e lucro andam juntos.
                  </p>
                </div>
                
                {/* Module 6 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">💡 Como Ser Escolhido Sem Concorrer Por Preço</h3>
                  <p className="text-[#D4AF37]">
                    Posicionamento simples e estratégico para fazer o cliente querer você — não um orçamento.
                    <br/><br/>
                    Quem domina o branding, domina o mercado.
                  </p>
                </div>
                
                {/* Module 7 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">🔥 Como Gerar Demanda Sem Fazer Propaganda Proibida</h3>
                  <p className="text-[#D4AF37]">
                    Estratégias éticas e eficazes para atrair clientes naturalmente.
                    <br/><br/>
                    A prospecção passiva é o novo ativo.
                  </p>
                </div>
                
                {/* Module 8 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">🎯 Como Conduzir a Conversa Para o "Sim"</h3>
                  <p className="text-[#D4AF37]">
                    Um roteiro leve e natural para fechar contratos sem parecer vendedor.
                    <br/><br/>
                    O segredo não é o que você fala. É como você conduz.
                  </p>
                </div>
                
                {/* Module 9 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">🌱 Pós-Atendimento Que Vende Sozinho</h3>
                  <p className="text-[#D4AF37]">
                    Transforme cada cliente em um divulgador silencioso do seu nome.
                    <br/><br/>
                    Nenhum anúncio supera um cliente encantado.
                  </p>
                </div>
                
                {/* Module 10 */}
                <div className="bg-black/40 border border-[#D4AF37]/20 rounded-lg p-6 hover:border-[#D4AF37] transition-all duration-300">
                  <h3 className="text-xl font-semibold mb-4 text-white">🤖 A Revolução Invisível</h3>
                  <p className="text-[#D4AF37]">
                    Aplicando IA de forma sistêmica com o maior ecossistema jurídico de IA do Brasil — LawX + SábioADV, com mais de 50.000 advogados impactados.
                    <br/><br/>
                    Você pode continuar competindo com esforço… ou liderar com inteligência.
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