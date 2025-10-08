export const User = {
  // Mock data para demonstração
  getAll: async () => {
    // Simula usuários do sistema
    return [
      {
        id: 1,
        nome: "Admin",
        email: "admin@eletrosol.com",
        role: "admin",
        created_date: new Date().toISOString()
      }
    ];
  },

  create: async (data) => {
    // Simula criação de usuário
    console.log('Usuário criado:', data);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      id: Date.now(),
      ...data,
      created_date: new Date().toISOString()
    };
  }
};