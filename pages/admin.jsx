import React, { useState, useEffect } from "react";
import { Lead } from "@/Entities/Lead";
import { Depoimento } from "@/Entities/Depoimento";
import { User } from "@/Entities/User";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Users, 
  MessageSquare, 
  CheckCircle, 
  XCircle, 
  Plus,
  Mail,
  Phone,
  Calendar,
  Star
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function AdminPage() {
  const [leads, setLeads] = useState([]);
  const [depoimentos, setDepoimentos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewTestimonialDialog, setShowNewTestimonialDialog] = useState(false);
  const [newTestimonial, setNewTestimonial] = useState({
    nome: "",
    texto: "",
    rating: 5,
    aprovado: false
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const [leadsData, depoimentosData] = await Promise.all([
      Lead.list("-created_date"),
      Depoimento.list("-created_date")
    ]);
    setLeads(leadsData);
    setDepoimentos(depoimentosData);
    setIsLoading(false);
  };

  const handleUpdateLeadStatus = async (leadId, newStatus) => {
    await Lead.update(leadId, { status: newStatus });
    loadData();
  };

  const handleToggleApproval = async (depoimentoId, currentStatus) => {
    await Depoimento.update(depoimentoId, { aprovado: !currentStatus });
    loadData();
  };

  const handleCreateTestimonial = async (e) => {
    e.preventDefault();
    await Depoimento.create(newTestimonial);
    setShowNewTestimonialDialog(false);
    setNewTestimonial({ nome: "", texto: "", rating: 5, aprovado: false });
    loadData();
  };

  const statusColors = {
    novo: "bg-blue-100 text-blue-800",
    contatado: "bg-yellow-100 text-yellow-800",
    convertido: "bg-green-100 text-green-800"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Painel Administrativo
          </h1>
          <p className="text-gray-600">Gerencie leads e depoimentos da landing page</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-none shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total de Leads</p>
                  <p className="text-3xl font-bold text-gray-900">{leads.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Novos Leads</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {leads.filter(l => l.status === 'novo').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Depoimentos</p>
                  <p className="text-3xl font-bold text-gray-900">{depoimentos.length}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Aprovados</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {depoimentos.filter(d => d.aprovado).length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="leads" className="space-y-6">
          <TabsList className="bg-white border shadow-sm">
            <TabsTrigger value="leads" className="data-[state=active]:bg-emerald-50">
              <Users className="w-4 h-4 mr-2" />
              Leads
            </TabsTrigger>
            <TabsTrigger value="testimonials" className="data-[state=active]:bg-emerald-50">
              <MessageSquare className="w-4 h-4 mr-2" />
              Depoimentos
            </TabsTrigger>
          </TabsList>

          {/* Leads Tab */}
          <TabsContent value="leads">
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle>Lista de Leads</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Telefone</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leads.map((lead) => (
                        <TableRow key={lead.id}>
                          <TableCell className="font-medium">{lead.nome}</TableCell>
                          <TableCell>
                            <a href={`mailto:${lead.email}`} className="text-blue-600 hover:underline">
                              {lead.email}
                            </a>
                          </TableCell>
                          <TableCell>{lead.telefone || "-"}</TableCell>
                          <TableCell>
                            {format(new Date(lead.created_date), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                          </TableCell>
                          <TableCell>
                            <Badge className={statusColors[lead.status]}>
                              {lead.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Select
                              value={lead.status}
                              onValueChange={(value) => handleUpdateLeadStatus(lead.id, value)}
                            >
                              <SelectTrigger className="w-36">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="novo">Novo</SelectItem>
                                <SelectItem value="contatado">Contatado</SelectItem>
                                <SelectItem value="convertido">Convertido</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Testimonials Tab */}
          <TabsContent value="testimonials">
            <Card className="border-none shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Depoimentos</CardTitle>
                <Dialog open={showNewTestimonialDialog} onOpenChange={setShowNewTestimonialDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Novo Depoimento
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Adicionar Depoimento</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCreateTestimonial} className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Nome</label>
                        <Input
                          required
                          value={newTestimonial.nome}
                          onChange={(e) => setNewTestimonial({...newTestimonial, nome: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Depoimento</label>
                        <Textarea
                          required
                          rows={4}
                          value={newTestimonial.texto}
                          onChange={(e) => setNewTestimonial({...newTestimonial, texto: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Avaliação</label>
                        <Select
                          value={String(newTestimonial.rating)}
                          onValueChange={(value) => setNewTestimonial({...newTestimonial, rating: Number(value)})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[5, 4, 3, 2, 1].map((num) => (
                              <SelectItem key={num} value={String(num)}>
                                {num} estrelas
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="aprovado"
                          checked={newTestimonial.aprovado}
                          onChange={(e) => setNewTestimonial({...newTestimonial, aprovado: e.target.checked})}
                        />
                        <label htmlFor="aprovado" className="text-sm font-medium">
                          Aprovar automaticamente
                        </label>
                      </div>
                      <Button type="submit" className="w-full">
                        Criar Depoimento
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {depoimentos.map((depoimento) => (
                    <Card key={depoimento.id} className={depoimento.aprovado ? "border-green-200" : "border-gray-200"}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{depoimento.nome}</h3>
                              <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < depoimento.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-600 mb-3">{depoimento.texto}</p>
                            <p className="text-sm text-gray-400">
                              {format(new Date(depoimento.created_date), "dd/MM/yyyy", { locale: ptBR })}
                            </p>
                          </div>
                          <Button
                            onClick={() => handleToggleApproval(depoimento.id, depoimento.aprovado)}
                            variant={depoimento.aprovado ? "outline" : "default"}
                            size="sm"
                            className={depoimento.aprovado ? "border-red-500 text-red-500 hover:bg-red-50" : "bg-green-600 hover:bg-green-700"}
                          >
                            {depoimento.aprovado ? (
                              <>
                                <XCircle className="w-4 h-4 mr-2" />
                                Desaprovar
                              </>
                            ) : (
                              <>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Aprovar
                              </>
                            )}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}