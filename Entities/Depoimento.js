// Mock data para demonstração
const mockDepoimentos = [
  {
    id: 1,
    nome: "Maria Silva",
    texto: "Comecei com o eBook da Eletrosol há 3 meses e já estou ganhando R$ 2.000 por mês vendendo produtos de limpeza. O conteúdo é incrível!",
    foto_url: "https://images.unsplash.com/photo-1494790108755-2616b612b1e5?w=150",
    rating: 5,
    aprovado: true
  },
  {
    id: 2,
    nome: "João Santos",
    texto: "Receitas fáceis de seguir e ingredientes acessíveis. Meu negócio cresceu 300% em 6 meses!",
    foto_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    rating: 5,
    aprovado: true
  },
  {
    id: 3,
    nome: "Ana Costa",
    texto: "Produtos de qualidade profissional que faço em casa. Meus clientes ficam impressionados!",
    foto_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    rating: 5,
    aprovado: true
  }
];

export const Depoimento = {
  filter: async (filters, sort, limit) => {
    // Simula uma consulta ao banco de dados
    let result = mockDepoimentos;
    
    if (filters.aprovado !== undefined) {
      result = result.filter(d => d.aprovado === filters.aprovado);
    }
    
    if (limit) {
      result = result.slice(0, limit);
    }
    
    return result;
  }
};