export const SendEmail = async (emailData) => {
  // Simula o envio de email
  console.log('Email enviado:', emailData);
  
  // Simula um delay de rede
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return {
    success: true,
    message: 'Email enviado com sucesso!'
  };
};