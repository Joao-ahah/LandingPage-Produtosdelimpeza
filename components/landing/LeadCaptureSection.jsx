import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lead } from "@/entities/Lead";
import { SendEmail } from "@/integrations/Core";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, User, Phone, CheckCircle, Gift } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function LeadCaptureSection() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await Lead.create(formData);
      
      await SendEmail({
        to: formData.email,
        subject: "Bem-vindo à Eletrosol! 🎉",
        body: `Olá ${formData.nome}!\n\nObrigado por se interessar pelo nosso eBook "Como Fazer Produtos de Limpeza".\n\nEm breve você receberá mais informações sobre como acessar o material completo.\n\nAté logo!\nEquipe Eletrosol`
      });

      setSubmitted(true);
      setFormData({ nome: "", email: "", telefone: "" });
    } catch (err) {
      setError("Ocorreu um erro. Por favor, tente novamente.");
    }

    setIsSubmitting(false);
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-emerald-100 rounded-full px-6 py-3 mb-6"
            >
              <Gift className="w-5 h-5 text-emerald-600" />
              <span className="text-emerald-900 font-semibold">Oferta Especial</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Garanta Seu{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                eBook Agora
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Preencha o formulário e receba informações exclusivas sobre como 
              começar seu negócio de produtos de limpeza
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-none shadow-2xl">
              <CardContent className="p-8 md:p-12">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Nome Completo *
                      </label>
                      <Input
                        required
                        placeholder="Seu nome completo"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        className="h-12 text-lg"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email *
                      </label>
                      <Input
                        required
                        type="email"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-12 text-lg"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Telefone (opcional)
                      </label>
                      <Input
                        placeholder="(00) 00000-0000"
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        className="h-12 text-lg"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 text-lg bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-lg"
                    >
                      {isSubmitting ? "Enviando..." : "Quero Receber Informações"}
                    </Button>

                    <p className="text-sm text-gray-500 text-center">
                      Ao enviar, você concorda em receber emails da Eletrosol
                    </p>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Cadastro Realizado com Sucesso!
                    </h3>
                    <p className="text-gray-600 mb-8">
                      Verifique seu email para receber mais informações sobre o eBook
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      variant="outline"
                    >
                      Cadastrar Outro Email
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
