'use client';

import { Card, CardContent } from "@/components/ui/card";

export function CustomerTestimonials() {
  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-black animate-fade-in">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold text-center mb-8">
          <span className="text-[#f5f5f0]">O que nossos clientes dizem</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="flex justify-center bg-black/40 border-[#a3ff00]/20">
            <CardContent className="p-4 w-full max-w-[340px]">
              <div className="aspect-[9/16] relative">
                <video 
                  className="w-full h-full rounded-lg object-cover"
                  controls
                  preload="none"
                  poster="https://customer-ewz4jndi2iwx6p5r.cloudflarestream.com/22757a266314162832fb53fd9a38615f/thumbnails/thumbnail.jpg"
                >
                  <source 
                    src="https://customer-ewz4jndi2iwx6p5r.cloudflarestream.com/22757a266314162832fb53fd9a38615f/downloads/default.mp4"
                    type="video/mp4"
                  />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>
            </CardContent>
          </Card>

          <Card className="flex justify-center bg-black/40 border-[#a3ff00]/20">
            <CardContent className="p-4 w-full max-w-[340px]">
              <div className="aspect-[9/16] relative">
                <video
                  className="w-full h-full rounded-lg object-cover"
                  controls
                  preload="none"
                  poster="https://customer-ewz4jndi2iwx6p5r.cloudflarestream.com/f691c4192e7dd997022d2816ac40a917/thumbnails/thumbnail.jpg"
                >
                  <source
                    src="https://customer-ewz4jndi2iwx6p5r.cloudflarestream.com/f691c4192e7dd997022d2816ac40a917/downloads/default.mp4"
                    type="video/mp4"
                  />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>
            </CardContent>
          </Card>

          <Card className="flex justify-center bg-black/40 border-[#a3ff00]/20">
            <CardContent className="p-4 w-full max-w-[340px]">
              <div className="aspect-[9/16] relative">
                <video
                  className="w-full h-full rounded-lg object-cover"
                  controls
                  preload="none"
                  poster="https://customer-ewz4jndi2iwx6p5r.cloudflarestream.com/b1f3a5b7b260c81345261067639928bd/thumbnails/thumbnail.jpg"
                >
                  <source
                    src="https://customer-ewz4jndi2iwx6p5r.cloudflarestream.com/b1f3a5b7b260c81345261067639928bd/downloads/default.mp4"
                    type="video/mp4"
                  />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
} 