import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Eletrosol
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Transformando vidas através do conhecimento sobre produtos de limpeza profissionais.
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <a href="mailto:eletrosol2021@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors">
                <Mail className="w-4 h-4" />
                eletrosol2021@gmail.com
              </a>
              <a href="tel:+5588992944273" className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors">
                <Phone className="w-4 h-4" />
                (88) 99294-4273
              </a>
              <div className="flex items-start gap-2 text-gray-400">
                <MapPin className="w-4 h-4 mt-1" />
                Russas, CE - Brasil
              </div>
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/eletrosolimp/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-pink-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                title="Instagram da Eletrosol"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@eletrosolnordeste7420"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-red-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                title="YouTube da Eletrosol"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              Siga-nos nas redes sociais para dicas e novidades!
            </p>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© 2025 Eletrosol. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-emerald-400 transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
