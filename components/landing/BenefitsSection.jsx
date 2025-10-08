import React from "react";
import { motion } from "framer-motion";
import { 
  BookOpen, 
  DollarSign, 
  Users, 
  Clock, 
  Award, 
  TrendingUp,
  Sparkles,
  CheckCircle 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: BookOpen,
    title: "Receitas Detalhadas",
    description: "Mais de 50 fórmulas profissionais com passo a passo completo",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: DollarSign,
    title: "Baixo Investimento",
    description: "Comece com menos de R$ 200 e tenha retorno rápido",
    color: "from-emerald-500 to-emerald-600"
  },
  {
    icon: Users,
    title: "Mercado Garantido",
    description: "Produtos essenciais que todos precisam diariamente",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Clock,
    title: "Trabalhe no Seu Tempo",
    description: "Flexibilidade total para produzir quando quiser",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: Award,
    title: "Qualidade Profissional",
    description: "Fórmulas testadas e aprovadas pela Eletrosol",
    color: "from-pink-500 to-pink-600"
  },
  {
    icon: TrendingUp,
    title: "Escalável",
    description: "Comece pequeno e cresça conforme a demanda",
    color: "from-cyan-500 to-cyan-600"
  }
];

const topics = [
  "Como fazer sabão líquido profissional",
  "Detergentes para diversas superfícies",
  "Amaciantes de roupas com fragrâncias",
  "Desinfetantes potentes e seguros",
  "Multiuso e limpadores específicos",
  "Técnicas de embalagem e rotulagem",
  "Precificação e cálculo de lucro",
  "Estratégias de vendas e divulgação"
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-emerald-100 rounded-full px-6 py-3 mb-6"
          >
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-900 font-semibold">O que você vai aprender</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Tudo que Você Precisa para{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Começar Hoje
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Um guia completo que vai do zero até a venda, com suporte e técnicas 
            profissionais da Eletrosol
          </p>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Topics list */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <Card className="border-none shadow-2xl bg-gradient-to-br from-blue-50 to-emerald-50">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Conteúdo Completo do eBook
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {topics.map((topic, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{topic}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
