# Pasta Public - Imagens da Landing Page

Esta pasta contém todos os recursos estáticos da landing page.

## Estrutura de Pastas:

### `/images/`
- **Imagens gerais** da landing page (hero, benefícios, etc.)

### `/images/gallery/`
- **Galeria de produtos** - Fotos dos produtos de limpeza
- Sugestão de nomes:
  - `produto-1.jpg` - Detergente em produção
  - `produto-2.jpg` - Produtos finalizados
  - `produto-3.jpg` - Embalagens profissionais
  - `produto-4.jpg` - Ambiente de produção
  - `produto-5.jpg` - Antes e depois da limpeza
  - `produto-6.jpg` - Ingredientes naturais

### `/images/testimonials/`
- **Fotos dos clientes** para depoimentos
- Sugestão de nomes:
  - `cliente-1.jpg` - Maria Silva
  - `cliente-2.jpg` - João Santos  
  - `cliente-3.jpg` - Ana Costa
  - (Use fotos profissionais ou stock photos de pessoas reais)

### `/icons/`
- **Ícones personalizados** e logos
- `favicon.ico` - Ícone do site
- `logo.png` - Logo da Eletrosol
- `apple-touch-icon.png` - Ícone para iOS

## Dicas para Imagens:

1. **Formatos recomendados:** JPG para fotos, PNG para transparência, WebP para otimização
2. **Resolução:** Máximo 1920px de largura para evitar carregamento lento
3. **Compressão:** Use ferramentas como TinyPNG para otimizar o tamanho
4. **Nomes:** Use nomes descritivos em português ou inglês (sem espaços ou acentos)

## Como usar no código:

\`\`\`jsx
// Imagem da galeria
<img src="/images/gallery/produto-1.jpg" alt="Produto de limpeza" />

// Foto do depoimento  
<img src="/images/testimonials/cliente-1.jpg" alt="Maria Silva" />

// Ícone
<img src="/icons/logo.png" alt="Eletrosol" />
\`\`\`