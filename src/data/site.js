// Conteúdo central do site: contatos, números e textos das seções.
// Alterar aqui reflete em toda a página (e nos dados para o Google).

const WHATSAPP_NUMBER = '5511946447239';

// Monta o link do WhatsApp já com a mensagem preenchida.
export const whatsappLink = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const messages = {
    schedule:
        'Olá! Vim pelo site e quero agendar uma coleta de óleo.\nEmpresa: \nEndereço: \nLitros por mês (aprox.): ',
    portal: 'Olá! Sou cliente da Godzilla e quero meu acesso ao Portal do Cliente.\nEmpresa: ',
};

// Endereço público do site, sem barra no final. Usado no canônico, no
// sitemap.xml e na imagem de prévia (ver scripts/prerender.js).
export const siteUrl = 'https://www.godzillacoletadeoleo.com.br';

// Textos usados nos metadados e nos dados estruturados para buscadores.
export const seo = {
    description:
        'Coleta de óleo de cozinha usado em São Paulo para restaurantes e padarias. Coleta em até 48h, recipientes grátis e pagamento em crédito, Pix ou produtos.',
    topics: [
        'Coleta de óleo de cozinha usado',
        'Reciclagem de óleo vegetal',
        'Compra de óleo de fritura usado',
        'Certificado de destinação de óleo',
        'Manifesto de Transporte de Resíduos (MTR)',
    ],
};

export const company = {
    name: 'Godzilla Coleta de Óleo',
    coverage: 'Capital e interior de São Paulo',
};

export const legal = {
    cnpj: '70.373.486/0001-99',
    legalName: '70.373.486 Luis Savio Santos de Siqueira',
};

export const contact = {
    whatsappLabel: '(11) 94644-7239',
    phoneLabel: '(11) 95758-2806',
    phoneUrl: 'tel:+5511957582806',
    email: 'contato@godzillacoletadeoleo.com.br',
    emailUrl: 'mailto:contato@godzillacoletadeoleo.com.br',
    instagramLabel: '@godzillacoleta',
    instagramUrl: 'https://www.instagram.com/godzillacoleta?igsh=MXdleTN0enlqN2V4cA==',
};

export const portalUrl = 'https://portal.godzillacoletadeoleo.com.br';

export const navigation = [
    { href: '#formas-de-receber', label: 'Formas de receber' },
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#portal', label: 'Portal' },
    { href: '#duvidas', label: 'Dúvidas' },
];

export const audiences = ['Restaurantes', 'Padarias', 'Hotéis', 'Redes de food service'];

// `value` numérico ganha animação de contagem; `text` é exibido como está.
export const stats = [
    { prefix: '+', value: 110, label: 'comércios atendidos' },
    { prefix: '+', value: 6, suffix: ' mil', label: 'litros coletados por mês' },
    { value: 48, suffix: 'h', label: 'prazo máximo de coleta' },
    { prefix: '+', value: 12, label: 'anos de experiência' },
];

// As três formas de receber pelo óleo (também viram ofertas nos dados estruturados).
export const paymentOptions = [
    {
        id: 'espaco-do-gourmet',
        value: 'R$ 4/L',
        title: 'Crédito em loja',
        text: 'Crédito na Espaço do Gourmet, referência em food service, para equipamentos, utensílios e assistência técnica.',
    },
    {
        id: 'pix',
        value: 'Pix',
        title: 'Pagamento na coleta',
        text: 'O valor cai na sua conta no momento da coleta, com o comprovante registrado no Portal.',
    },
    {
        id: 'produtos',
        value: 'Troca',
        title: 'Produtos de limpeza',
        text: 'O óleo usado volta para a sua cozinha como produtos de limpeza, escolhidos no catálogo do Portal.',
    },
];

export const howItWorks = [
    { title: 'Agende', text: 'Pelo WhatsApp ou pelo Portal, com o volume aproximado do mês.' },
    { title: 'Armazene', text: 'Entregamos os recipientes, sem custo.' },
    { title: 'Coletamos', text: 'Em até 48h, com o coletor confirmado antes.' },
    { title: 'Receba', text: 'Crédito, Pix ou produtos, e o certificado no Portal.' },
];

// Módulos do Portal do Cliente em produção.
export const portalFeatures = [
    { title: 'Coletas', text: 'Histórico, status e pedido de nova coleta.' },
    { title: 'Certificados', text: 'Comprovante de destinação de cada coleta.' },
    { title: 'Ganhos', text: 'Crédito, Pix e produtos recebidos.' },
    { title: 'Documentos', text: 'Contrato e licenças sempre à mão.' },
];

// Dados de exemplo do mockup do Portal do Cliente (ilustrativos).
export const portalPreview = {
    months: [
        { label: 'Jun', liters: 90 },
        { label: 'Jul', liters: 110 },
        { label: 'Ago', liters: 100 },
        { label: 'Set', liters: 130 },
        { label: 'Out', liters: 120 },
        { label: 'Nov', liters: 150 },
    ],
    certificates: [
        { number: 'GZ-2026-000123', date: '10/11/2026', liters: 150 },
        { number: 'GZ-2026-000098', date: '08/10/2026', liters: 120 },
    ],
};

// Conformidade: o que acompanha cada coleta.
export const compliance = [
    {
        title: 'Certificado de destinação',
        text: 'Emitido a cada coleta e disponível no Portal para qualquer fiscalização.',
    },
    {
        title: 'Transporte registrado',
        text: 'Transportador cadastrado no SIGOR/MTR da CETESB.',
    },
    {
        title: 'Destinação final licenciada',
        text: 'O óleo vai para uma destinadora licenciada e vira biodiesel e novos produtos.',
    },
];

export const clients = [
    '/cliente-1.svg',
    '/cliente-2.svg',
    '/cliente-3.svg',
    '/cliente-4.svg',
    '/cliente-5.svg',
];

export const faq = [
    {
        question: 'Como funciona a coleta de óleo de cozinha usado?',
        answer: 'Você agenda pelo WhatsApp ou pelo Portal, a Godzilla entrega os recipientes sem custo e, quando estiverem cheios, coleta em até 48 horas. Cada coleta gera um certificado de destinação.',
    },
    {
        question: 'Quanto eu recebo pelo óleo?',
        answer: 'Você escolhe: R$ 4 por litro em crédito na Espaço do Gourmet, Pix no momento da coleta (valor conforme o volume) ou troca por produtos de limpeza. Dá para combinar as opções.',
    },
    {
        question: 'Como funciona o crédito na Espaço do Gourmet?',
        answer: 'Cada litro gera R$ 4 em crédito, sem validade, para equipamentos, utensílios e assistência técnica. O crédito paga até 50% de cada compra. A loja fica na Av. Washington Luís, 3567, em São Paulo.',
    },
    {
        question: 'Tem volume mínimo para a coleta?',
        answer: 'Sim, 50 litros por coleta.',
    },
    {
        question: 'Quais regiões vocês atendem?',
        answer: 'Toda a capital de São Paulo e cidades do interior do estado.',
    },
    {
        question: 'Preciso comprar os recipientes?',
        answer: 'Não. As bombonas de armazenamento são fornecidas pela Godzilla, sem custo.',
    },
    {
        question: 'Recebo algum documento da coleta?',
        answer: 'Sim. Toda coleta gera um certificado de destinação, que fica disponível no Portal do Cliente.',
    },
    {
        question: 'O que é o Portal do Cliente?',
        answer: 'É a área online de cada comércio, com histórico de coletas, certificados, ganhos, contrato e licenças. O acesso é liberado para todos os clientes Godzilla.',
    },
    {
        question: 'Como confirmo que o coletor é da Godzilla?',
        answer: 'Antes de cada coleta avisamos pelo WhatsApp oficial (11) 94644-7239 o dia e o nome do coletor, que vai uniformizado e em veículo identificado. Na dúvida, fale com a gente antes de entregar o óleo.',
    },
];
