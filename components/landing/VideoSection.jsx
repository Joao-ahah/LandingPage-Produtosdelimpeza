import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    console.log('Botão clicado!'); // Debug
    setIsPlaying(true);
  };

  const openVideoInNewTab = () => {
    window.open('https://www.youtube.com/shorts/HpTrjGxEZww', '_blank');
  };

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section header */}
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Veja Como É{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                Simples e Rápido
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 max-w-2xl mx-auto"
            >
              Assista este vídeo e descubra como pessoas comuns estão transformando 
              suas vidas fabricando produtos de limpeza
            </motion.p>
          </div>

          {/* Video container - Otimizado para YouTube Shorts */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl bg-gray-900 mx-auto"
            style={{ 
              aspectRatio: isPlaying ? '16/9' : '16/9', // Mantém 16:9 para melhor visualização no desktop
              maxWidth: '800px' 
            }}
          >
            {!isPlaying ? (
              <>
                {/* YouTube thumbnail */}
                <img 
                  src="https://img.youtube.com/vi/HpTrjGxEZww/maxresdefault.jpg"
                  alt="Thumbnail do vídeo Eletrosol"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePlayVideo}
                    className="w-20 h-20 md:w-28 md:h-28 bg-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:shadow-emerald-500/50 cursor-pointer z-10"
                    type="button"
                  >
                    <Play className="w-10 h-10 md:w-14 md:h-14 text-emerald-600 ml-2" fill="currentColor" />
                  </motion.button>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-2">Fabricação de Produtos de Limpeza</h3>
                    <p className="text-white/90">Vídeo rápido com dicas essenciais da Eletrosol</p>
                    <span className="inline-block bg-red-600 text-white text-xs px-2 py-1 rounded mt-2">
                      📱 YouTube Shorts
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="absolute inset-0 w-full h-full">
                <iframe
                  className="w-full h-full border-0"
                  src="https://www.youtube.com/embed/HpTrjGxEZww?autoplay=1&rel=0&modestbranding=1&showinfo=0&controls=1&fs=1"
                  title="Como Fabricar Produtos de Limpeza - Eletrosol"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
                {/* Botão de fechar/voltar */}
                <button
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors z-10"
                  title="Fechar vídeo"
                >
                  ✕
                </button>
              </div>
            )}
          </motion.div>

          {/* Video caption */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-8"
          >
            <p className="text-gray-600 text-lg mb-4">
              Assista agora e descubra como começar seu próprio negócio
            </p>
            
            {/* Botão alternativo para abrir no YouTube */}
            <button
              onClick={openVideoInNewTab}
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm font-medium"
            >
              📺 Assistir no YouTube
            </button>
            
            <p className="text-gray-400 text-xs mt-2">
              Caso o vídeo não carregue acima, clique para assistir no YouTube
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}