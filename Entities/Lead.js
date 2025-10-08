export const Lead = {
  create: async (data) => {
    // Simula o salvamento no banco de dados
    console.log('Lead salvo:', data);
    
    // Simula um delay de rede
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      id: Date.now(),
      ...data,
      status: 'novo',
      created_date: new Date().toISOString()
    };
  }
};