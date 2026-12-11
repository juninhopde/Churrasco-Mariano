# SEO — Mariano Churrasco

## Implementado
- Título, descrição, canonical e metadados sociais com URL absoluta e imagem própria real (490 × 330). Uma imagem 1200 × 630 ainda é recomendada.
- WebSite e FoodEstablishment em JSON-LD, com nome alternativo, contato, área atendida e Instagram já publicados no projeto.
- Favicon PNG e apple-touch-icon 180 × 180 derivados do símbolo já existente.
- Robots e sitemap existentes preservados; llms.txt adicionado (não garante presença em respostas de IA).
- Verificação automatizada dos arquivos SEO e build em PR; versão offline atualizada para incorporar os PNGs.
- Layout, formulário, cardápio, fotos visíveis e WhatsApp preservados. Hero já mostra serviço e cidade; rodapé contém nome e contato.

## Pendências / fora do código
- Confirmar horário, endereço de atendimento (se houver local aberto a clientes) e área de atendimento no Perfil da Empresa. Não publicar endereço residencial nem criar fichas duplicadas para cidades atendidas.
- Verificar propriedade no Search Console, enviar sitemap e solicitar indexação; verificar no Bing Webmaster Tools. Não há acesso ou verificação comprovada aqui.
- GA4 / GTM / Meta Pixel: IDs estão vazios em src/config/analytics.ts. Não inserir rastreadores fictícios; configurar integração e mecanismo de consentimento quando os IDs e finalidades forem confirmados. Pixel apenas se houver finalidade de anúncios.
- Validar HTTPS, redirecionamentos, headers de segurança, Core Web Vitals e responsividade na hospedagem efetiva após deploy. GitHub Pages não permite configurar headers arbitrários diretamente pelo HTML.
- Revisar imagens e texto alternativo de todo o site com teste de acessibilidade; imagens decorativas devem manter alt vazio.
- Solicitar avaliações autênticas. Nome e ícone na busca são escolhidos pelo Google, sem garantia de ranking ou prazo.
- Substituir imagem social por foto própria em 1200 × 630 quando houver original adequado, sem esticar imagem pequena.

## Conferência
- https://marianochurrasco.com.br/sitemap.xml
- https://marianochurrasco.com.br/robots.txt
- https://marianochurrasco.com.br/llms.txt
- https://search.google.com/search-console
- Buscar por Mariano Churrasco, churrasqueiro Bragança Paulista e buffet de churrasco Bragança Paulista.
