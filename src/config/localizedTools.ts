import type { CategoryId } from "./tools";

export type Phase2Lang = "hi" | "es" | "pt";

export const PHASE2_LANG_META: Record<
  Phase2Lang,
  {
    hreflang: string;
    ogLocale: string;
    nativeName: string;
    homeLabel: string;
    privacyLine: string;
    aboutHeading: string;
    howHeading: string;
    exampleHeading: string;
    limitsHeading: string;
    faqHeading: string;
    relatedHeading: string;
    backToHub: string;
    countryCode: string;
  }
> = {
  hi: {
    hreflang: "hi",
    ogLocale: "hi_IN",
    nativeName: "हिन्दी",
    homeLabel: "होम",
    privacyLine: "सीधे आपके ब्राउज़र में चलता है · कोई फ़ाइल अपलोड नहीं",
    aboutHeading: "इस टूल के बारे में",
    howHeading: "कैसे इस्तेमाल करें",
    exampleHeading: "उदाहरण (Solved Example)",
    limitsHeading: "प्राइवेसी और सीमाएँ",
    faqHeading: "अक्सर पूछे जाने वाले सवाल",
    relatedHeading: "इसी भाषा में अन्य टूल्स",
    backToHub: "हिन्दी होम पेज देखें",
    countryCode: "IN",
  },
  es: {
    hreflang: "es",
    ogLocale: "es_ES",
    nativeName: "Español",
    homeLabel: "Inicio",
    privacyLine: "Funciona localmente en tu navegador · Sin subir archivos",
    aboutHeading: "Sobre esta herramienta",
    howHeading: "Cómo usarla",
    exampleHeading: "Ejemplo resuelto",
    limitsHeading: "Privacidad y límites",
    faqHeading: "Preguntas frecuentes",
    relatedHeading: "Más herramientas en español",
    backToHub: "Volver al inicio en español",
    countryCode: "ES",
  },
  pt: {
    hreflang: "pt-BR",
    ogLocale: "pt_BR",
    nativeName: "Português",
    homeLabel: "Início",
    privacyLine: "Funciona localmente no seu navegador · Sem envio de arquivos",
    aboutHeading: "Sobre esta ferramenta",
    howHeading: "Como usar",
    exampleHeading: "Exemplo prático",
    limitsHeading: "Privacidade e limites",
    faqHeading: "Perguntas frequentes",
    relatedHeading: "Mais ferramentas em português",
    backToHub: "Voltar para o início em português",
    countryCode: "BR",
  },
};

export const PHASE2_LANGS: Phase2Lang[] = ["hi", "es", "pt"];

export interface LocalizedToolContent {
  toolId: string;
  category: CategoryId;
  slug: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  shortDesc: string;
  about: string;
  howToUse: string[];
  example: string;
  privacyNote: string;
  limits: string[];
  faqs: { q: string; a: string }[];
}

/**
 * Modular translation registry for Test + Phase 2 (Rule #8 of client guide).
 * 5 top tools × 3 languages (Hindi, Spanish, Portuguese BR) = 15 full SSR pages.
 * Adding another language/tool only requires appending an entry here — routes,
 * sitemap, hreflang, and internal links update automatically.
 */
export const LOCALIZED_TOOLS: Record<Phase2Lang, LocalizedToolContent[]> = {
  // ── PORTUGUESE (Brazil — pt-BR) ────────────────────────────────────────────
  pt: [
    {
      toolId: "merge-pdf",
      category: "pdf",
      slug: "merge-pdf",
      name: "Juntar PDF",
      seoTitle: "Juntar PDF Online Grátis — Unir Vários PDFs sem Upload",
      metaDescription:
        "Junte vários arquivos PDF em um único documento grátis e direto no navegador. Reordene páginas antes de baixar, sem login e sem marca d'água.",
      h1: "Juntar PDF Online Grátis",
      shortDesc: "Reúna dois ou mais arquivos PDF em um só documento diretamente no navegador.",
      about:
        "Com a ferramenta Juntar PDF você combina contratos, trabalhos da faculdade, boletos e comprovantes em um único arquivo PDF organizado. Todo o processamento acontece localmente usando pdf-lib — seus documentos pessoais não são enviados para nenhum servidor.",
      howToUse: [
        "Clique ou arraste dois ou mais arquivos PDF para a área acima.",
        "Use as setas para cima e para baixo para definir a ordem exata das páginas.",
        "Toque em 'Process & Download PDF' para gerar e salvar o arquivo final.",
      ],
      example:
        "Exemplo: você tem 'contrato-parte1.pdf' (3 páginas) e 'anexos.pdf' (2 páginas). Ao selecionar os dois e clicar para juntar, o navegador gera 'merged.pdf' com 5 páginas na ordem escolhida.",
      privacyNote:
        "Os arquivos nunca saem do seu celular ou computador. Fechar a aba apaga os dados da memória imediatamente.",
      limits: [
        "Funciona com arquivos PDF padrão sem senha.",
        "Sem limite fixo de servidor — arquivos muito grandes dependem da memória do dispositivo.",
        "Sem marca d'água e sem cadastro.",
      ],
      faqs: [
        { q: "Preciso pagar ou criar conta para juntar PDF?", a: "Não. O uso é totalmente gratuito, sem login e sem marca d'água." },
        { q: "Meus PDFs ficam salvos em algum servidor?", a: "Não. Tudo é processado direto no seu navegador." },
        { q: "Funciona no celular iPhone e Android?", a: "Sim. No iPhone, use os botões de salvar/compartilhar exibidos logo após gerar o arquivo." },
      ],
    },
    {
      toolId: "emi-calculator",
      category: "money",
      slug: "emi-calculator",
      name: "Calculadora de Parcela (EMI)",
      seoTitle: "Calculadora de Financiamento e Parcela Mensal (EMI) Grátis",
      metaDescription:
        "Calcule a parcela mensal de empréstimos e financiamentos, total de juros e valor pago com controles deslizantes direto no navegador.",
      h1: "Calculadora de Parcela Mensal (EMI)",
      shortDesc: "Simule valor da parcela, juros totais e prazo do empréstimo ou financiamento.",
      about:
        "Esta calculadora utiliza a fórmula padrão de juros compostos (Tabela Price / EMI) para mostrar quanto você pagará por mês em um financiamento ou empréstimo pessoal, separando claramente amortização do valor principal e juros acumulados.",
      howToUse: [
        "Ajuste o valor total do empréstimo no controle deslizante (ou troque a moeda para BRL R$ no menu da bandeira no topo).",
        "Defina a taxa de juros anual (% a.a.).",
        "Escolha o prazo em anos para comparar o impacto nas parcelas e nos juros totais.",
      ],
      example:
        "Exemplo: um financiamento de R$ 100.000,00 a 12% ao ano por 5 anos (60 parcelas) resulta em parcela aproximada de R$ 2.224,44, com cerca de R$ 33.467 em juros totais.",
      privacyNote: "Os cálculos acontecem somente no seu navegador. Nenhum valor financeiro é enviado para servidores.",
      limits: [
        "Fórmula matemática estimada — não inclui IOF, seguros obrigatórios ou tarifas bancárias.",
        "Confira sempre o CET (Custo Efetivo Total) oficial no banco antes de assinar.",
      ],
      faqs: [
        { q: "O resultado vale como proposta oficial de banco?", a: "Não. Use como simulação inicial e confirme sempre o CET oficial com sua instituição financeira." },
        { q: "Posso usar valores em reais (R$)?", a: "Sim. Selecione a bandeira do Brasil no topo para formatar em R$." },
        { q: "Aumentar o prazo reduz os juros totais?", a: "Não. Prazos maiores reduzem a parcela mensal, mas aumentam o total de juros pagos ao longo do tempo." },
      ],
    },
    {
      toolId: "cgpa-calculator",
      category: "calc",
      slug: "cgpa-to-percentage",
      name: "Converter Nota (CGPA para %)",
      seoTitle: "Conversor de CGPA / GPA para Porcentagem Online Grátis",
      metaDescription:
        "Converta médias acadêmicas em escala 4.0, 5.0 ou 10 pontos (CGPA) para porcentagem rapidamente no navegador.",
      h1: "Conversor de CGPA / GPA para Porcentagem",
      shortDesc: "Transforme notas em escala 4.0, 5.0 ou 10 pontos em percentual estimado.",
      about:
        "Estudantes que se candidatam a bolsas internacionais ou intercâmbios frequentemente precisam converter notas de escalas diferentes. Selecione a escala desejada (4.0, 5.0 ou 10 pontos) e copie o percentual estimado em um clique.",
      howToUse: [
        "Escolha a escala correspondente ao seu histórico escolar (ex.: 4.0 ou 10 pontos).",
        "Digite sua média (ex.: 3,6 ou 8,4).",
        "Copie o percentual calculado para suas anotações ou formulários.",
      ],
      example: "Exemplo: na escala 4.0, um GPA de 3.4 equivale a aproximadamente 85,00% na conversão linear (× 25).",
      privacyNote: "Suas notas são processadas localmente e não ficam armazenadas.",
      limits: ["Cada universidade define sua própria tabela oficial — sempre verifique o edital da instituição de destino."],
      faqs: [
        { q: "Posso converter escala 4.0 para %?", a: "Sim. Basta selecionar o botão '4.0 Scale' e informar seu GPA." },
        { q: "Essa conversão substitui o histórico oficial?", a: "Não. É apenas uma estimativa rápida para planejamento." },
      ],
    },
    {
      toolId: "percentage-calculator",
      category: "calc",
      slug: "percentage-calculator",
      name: "Calculadora de Porcentagem",
      seoTitle: "Calculadora de Porcentagem Online Grátis — Desconto e Variação",
      metaDescription:
        "Calcule X% de Y, descubra qual porcentagem um número representa do outro e veja aumento ou queda percentual na hora.",
      h1: "Calculadora de Porcentagem Online Grátis",
      shortDesc: "Resolva X% de Y, proporções e variação percentual em uma única tela.",
      about:
        "Ideal para compras, impostos, metas de vendas e estudos. Informe dois valores (A e B) para ver imediatamente três cálculos úteis: quanto é A% de B, qual porcentagem A representa de B e qual foi a variação percentual entre eles.",
      howToUse: [
        "Digite o primeiro valor no campo 'Value A'.",
        "Digite o segundo valor no campo 'Value B'.",
        "Leia os três resultados instantaneamente abaixo.",
      ],
      example:
        "Exemplo: com A = 20 e B = 250, você vê que 20% de 250 é 50,00; 20 é 8,00% de 250; e de 20 para 250 houve alta de +1150%.",
      privacyNote: "Cálculo instantâneo local no seu navegador.",
      limits: ["Evite usar zero como denominador ao calcular variação percentual."],
      faqs: [
        { q: "Serve para calcular aumento salarial ou desconto?", a: "Sim. Use o cartão '% change' para comparar o valor antigo (A) com o novo valor (B)." },
        { q: "Funciona no celular sem instalar app?", a: "Sim, abre direto no navegador." },
      ],
    },
    {
      toolId: "qr-generator",
      category: "util",
      slug: "qr-code-generator",
      name: "Gerador de QR Code Grátis",
      seoTitle: "Gerador de QR Code com Logo Grátis — URL, Wi-Fi e PNG",
      metaDescription:
        "Crie QR Codes estáticos que não expiram para sites, redes Wi-Fi ou links com opção de cor personalizada e logo central em PNG.",
      h1: "Gerador de QR Code com Logo Grátis",
      shortDesc: "Gere QR Codes escaneáveis em PNG para links, Wi-Fi e muito mais.",
      about:
        "Diferente de geradores que colocam links encurtados e expiram depois de alguns dias, este criador gera QR Codes estáticos com correção de erro alta (nível H). Eles apontam diretamente para o seu endereço e funcionam para sempre.",
      howToUse: [
        "Escolha o modo (URL, UPI ou Wi-Fi) e digite o endereço ou nome da rede.",
        "Personalize a cor e adicione um logo opcional no centro.",
        "Baixe o arquivo PNG pronto para imprimir ou compartilhar.",
      ],
      example:
        "Exemplo: digite 'https://ilovefreetool.in', escolha a cor verde escura e baixe o QR Code PNG em alta nitidez para cartazes ou cartões.",
      privacyNote: "A imagem é gerada localmente via canvas no navegador — nenhum link é rastreado.",
      limits: ["Teste sempre a leitura com a câmera do celular antes de imprimir em grande quantidade."],
      faqs: [
        { q: "Os QR Codes gerados expiram?", a: "Não. São estáticos e apontam direto para o conteúdo informado." },
        { q: "Posso colocar a logo da minha loja no centro?", a: "Sim. A correção de erro nível H mantém o código escaneável mesmo com logo central." },
      ],
    },
  ],

  // ── SPANISH (es) ───────────────────────────────────────────────────────────
  es: [
    {
      toolId: "merge-pdf",
      category: "pdf",
      slug: "merge-pdf",
      name: "Unir PDF",
      seoTitle: "Unir PDF Online Gratis — Combinar Varios PDF sin Subir Archivos",
      metaDescription:
        "Une varios archivos PDF en un solo documento directamente en tu navegador. Reordena las páginas gratis, sin registro y sin marca de agua.",
      h1: "Unir PDF Online Gratis",
      shortDesc: "Combina dos o más archivos PDF en un único documento desde tu navegador.",
      about:
        "Con Unir PDF puedes combinar contratos, apuntes, facturas o justificantes en un solo archivo ordenado. Todo se procesa localmente en tu navegador con pdf-lib, así que tus documentos confidenciales nunca se suben a ningún servidor.",
      howToUse: [
        "Selecciona o arrastra dos o más archivos PDF al recuadro superior.",
        "Usa las flechas para ordenar los documentos antes de combinarlos.",
        "Pulsa 'Process & Download PDF' para descargar el archivo final.",
      ],
      example:
        "Ejemplo: si tienes 'apuntes-tema1.pdf' (4 páginas) y 'resumen.pdf' (2 páginas), obtendrás un único PDF de 6 páginas en el orden que elegiste.",
      privacyNote: "Tus archivos permanecen siempre en tu dispositivo y se eliminan de la memoria al cerrar la pestaña.",
      limits: [
        "Admite archivos PDF estándar sin contraseña.",
        "Sin límite artificial de servidor; depende únicamente de la memoria de tu dispositivo.",
      ],
      faqs: [
        { q: "¿Es gratis unir PDF sin marca de agua?", a: "Sí, totalmente gratis, sin registro y sin marcas de agua." },
        { q: "¿Mis PDF se suben a Internet?", a: "No. Todo el proceso ocurre de forma local en tu navegador." },
        { q: "¿Funciona en iPhone y Android?", a: "Sí. En iPhone puedes usar los botones de Guardar o Compartir que aparecen tras generar el PDF." },
      ],
    },
    {
      toolId: "emi-calculator",
      category: "money",
      slug: "emi-calculator",
      name: "Calculadora de Cuota (EMI)",
      seoTitle: "Calculadora de Préstamo y Cuota Mensual Online Gratis",
      metaDescription:
        "Estima tu cuota mensual de hipoteca o préstamo, intereses totales y capital amortizado con controles interactivos.",
      h1: "Calculadora de Préstamo y Cuota Mensual",
      shortDesc: "Calcula la cuota mensual, los intereses y el pago total de un préstamo.",
      about:
        "Calcula la cuota fija mensual de cualquier préstamo o hipoteca usando amortización estándar. Visualiza en segundos qué parte corresponde a capital y cuánto pagarás en intereses durante toda la vida del crédito.",
      howToUse: [
        "Elige tu moneda en el selector de bandera superior (EUR €, USD $, etc.).",
        "Ajusta el importe del préstamo, la tasa de interés anual y los años.",
        "Compara el pago mensual y el desglose total al instante.",
      ],
      example:
        "Ejemplo: un préstamo de €15.000 al 6% anual durante 5 años da una cuota mensual aproximada de €289,99 y unos €2.399 en intereses totales.",
      privacyNote: "No enviamos ni almacenamos tus datos financieros en ningún servidor.",
      limits: ["No incluye comisiones de apertura, seguros ni impuestos locales. Consulta siempre la TAE oficial de tu banco."],
      faqs: [
        { q: "¿Es un presupuesto oficial del banco?", a: "No. Es una estimación matemática rápida para planificar antes de solicitar financiación." },
        { q: "¿Puedo cambiar la moneda a euros?", a: "Sí, pulsa el botón de bandera arriba para seleccionar España (EUR)." },
      ],
    },
    {
      toolId: "cgpa-calculator",
      category: "calc",
      slug: "cgpa-to-percentage",
      name: "Convertir CGPA a Porcentaje",
      seoTitle: "Convertir CGPA / GPA a Porcentaje Online Gratis",
      metaDescription:
        "Convierte calificaciones en escala de 4.0, 5.0 o 10 puntos a porcentaje estimado al instante en tu navegador.",
      h1: "Convertir CGPA / GPA a Porcentaje",
      shortDesc: "Convierte promedios académicos de 10, 5 o 4 puntos a porcentaje.",
      about:
        "Útil para solicitudes de becas, intercambios Erasmus y formularios internacionales donde te piden equivalencias entre notas sobre 10, GPA sobre 4.0 y porcentajes.",
      howToUse: [
        "Selecciona la escala correspondiente a tu expediente.",
        "Introduce tu nota media.",
        "Pulsa Copy para copiar el porcentaje estimado.",
      ],
      example: "Ejemplo: en escala de 10 puntos (Anna ×10), un 8.2 equivale a 82.00%; en escala 4.0, un 3.6 equivale a 90.00%.",
      privacyNote: "Tus calificaciones nunca salen de tu navegador.",
      limits: ["Cada universidad utiliza reglas propias de equivalencia — verifica siempre la tabla oficial."],
      faqs: [
        { q: "¿Incluye escala 4.0 y 5.0?", a: "Sí, puedes cambiar entre escalas de 10, 5 y 4 puntos con un clic." },
        { q: "¿Sirve como traducción oficial?", a: "No, es una herramienta orientativa de planificación." },
      ],
    },
    {
      toolId: "percentage-calculator",
      category: "calc",
      slug: "percentage-calculator",
      name: "Calculadora de Porcentaje",
      seoTitle: "Calculadora de Porcentajes Online Gratis — Aumentos y Descuentos",
      metaDescription:
        "Calcula X% de Y, qué porcentaje representa una cifra sobre otra y el porcentaje de aumento o reducción al instante.",
      h1: "Calculadora de Porcentajes Online Gratis",
      shortDesc: "Resuelve porcentajes, proporciones y variaciones en un segundo.",
      about:
        "Obtén al instante tres cálculos frecuentes escribiendo solo dos números (A y B): el porcentaje de un total, la proporción entre dos cantidades y el cambio porcentual entre un valor inicial y otro final.",
      howToUse: [
        "Escribe el primer número en 'Value A'.",
        "Escribe el segundo número en 'Value B'.",
        "Consulta los tres resultados actualizados en vivo.",
      ],
      example: "Ejemplo: si un producto pasa de 80 (A) a 100 (B), la herramienta muestra un aumento de +25.00%.",
      privacyNote: "Todos los cálculos se realizan en tu dispositivo.",
      limits: ["Si B es 0, la proporción no se calcula para evitar división por cero."],
      faqs: [
        { q: "¿Sirve para calcular rebajas e IVA?", a: "Sí, introduce el porcentaje en A y el precio en B para ver la cantidad exacta." },
        { q: "¿Necesita conexión tras cargar?", a: "No, funciona completamente en el navegador." },
      ],
    },
    {
      toolId: "qr-generator",
      category: "util",
      slug: "qr-code-generator",
      name: "Generador de Código QR Gratis",
      seoTitle: "Generador de Códigos QR con Logo Gratis — URL, Wi-Fi y PNG",
      metaDescription:
        "Crea códigos QR estáticos sin caducidad para páginas web, redes Wi-Fi o texto, con color y logo opcional en formato PNG.",
      h1: "Generador de Códigos QR con Logo Gratis",
      shortDesc: "Crea QR escaneables en PNG para enlaces, Wi-Fi y negocios.",
      about:
        "Genera códigos QR estáticos de alta corrección de errores (nivel H) directamente en tu navegador. No usamos redirecciones intermedias, así que tus QR nunca caducan ni rastrean a tus clientes.",
      howToUse: [
        "Selecciona el tipo (URL, UPI o Wi-Fi) y escribe los datos.",
        "Elige el color y sube un logotipo opcional si lo deseas.",
        "Descarga el archivo PNG listo para imprimir.",
      ],
      example: "Ejemplo: introduce la dirección de tu web o carta digital, añade tu logo y descarga el PNG para colocarlo en mesas o folletos.",
      privacyNote: "El código QR se dibuja localmente en tu navegador sin enviarse a servidores.",
      limits: ["Escanea siempre una prueba con tu móvil antes de imprimir grandes tiradas."],
      faqs: [
        { q: "¿Caducan estos códigos QR?", a: "No, son códigos estáticos permanentes." },
        { q: "¿Puedo añadir el logo de mi marca?", a: "Sí, el nivel de corrección H permite leer el código con un logo central." },
      ],
    },
  ],

  // ── HINDI (hi) ─────────────────────────────────────────────────────────────
  hi: [
    {
      toolId: "merge-pdf",
      category: "pdf",
      slug: "merge-pdf",
      name: "PDF जोड़ें (Merge PDF)",
      seoTitle: "PDF जोड़ें ऑनलाइन फ्री — बिना अपलोड कई PDF मिलाएँ",
      metaDescription:
        "कई PDF फ़ाइलों को बिना लॉगिन और बिना वॉटरमार्क सीधे अपने ब्राउज़र में जोड़ें। फ़ाइलों का क्रम बदलें और तुरंत डाउनलोड करें।",
      h1: "PDF फ़ाइलें ऑनलाइन फ्री जोड़ें (Merge PDF)",
      shortDesc: "कई PDF दस्तावेज़ों को बिना सर्वर अपलोड एक ही PDF में मिलाएँ।",
      about:
        "यह टूल आपकी मार्कशीट, आधार/फॉर्म, नोट्स या ऑफिस रिपोर्ट की अलग-अलग PDF फ़ाइलों को एक साफ PDF में जोड़ देता है। पूरा काम pdf-lib के ज़रिये सीधे आपके ब्राउज़र में होता है — कोई फ़ाइल किसी सर्वर पर नहीं जाती।",
      howToUse: [
        "दो या दो से अधिक PDF फ़ाइलें चुनें या बॉक्स में ड्रॉप करें।",
        "ऊपर/नीचे तीर (Arrow) से फ़ाइलों का सही क्रम सेट करें।",
        "'Process & Download PDF' दबाएँ और नई PDF तुरंत सेव करें।",
      ],
      example: "उदाहरण: अगर आपके पास 'marksheet.pdf' (1 पेज) और 'certificate.pdf' (2 पेज) हैं, तो दोनों मिलाकर 3 पेज की एक PDF बन जाएगी।",
      privacyNote: "आपकी फ़ाइलें आपके फ़ोन या कंप्यूटर से बाहर कभी नहीं जातीं।",
      limits: ["बिना पासवर्ड वाली सामान्य PDF फ़ाइलें समर्थित हैं।", "कोई वॉटरमार्क या लॉगिन नहीं।"],
      faqs: [
        { q: "क्या मेरी PDF सर्वर पर सेव होती है?", a: "नहीं। सब कुछ आपके ब्राउज़र में लोकल चलता है।" },
        { q: "iPhone पर PDF सेव न हो तो क्या करें?", a: "बने हुए कार्ड में 'Share / Save to Files' या 'Download Again' बटन दबाएँ।" },
        { q: "क्या इसमें वॉटरमार्क लगता है?", a: "नहीं, डाउनलोड हुई PDF बिल्कुल साफ होती है।" },
      ],
    },
    {
      toolId: "emi-calculator",
      category: "money",
      slug: "emi-calculator",
      name: "EMI कैलकुलेटर",
      seoTitle: "EMI कैलकुलेटर फ्री — होम, कार व पर्सनल लोन किश्त निकालें",
      metaDescription:
        "होम लोन, कार लोन या पर्सनल लोन की मासिक EMI, कुल ब्याज और भुगतान राशि का तुरंत अनुमान लगाएँ।",
      h1: "ऑनलाइन EMI कैलकुलेटर — मासिक लोन किश्त",
      shortDesc: "मूलधन, ब्याज दर और अवधि के आधार पर EMI व कुल ब्याज जानें।",
      about:
        "लोन लेने से पहले हर महीने कितनी किश्त (EMI) जाएगी और कुल कितना ब्याज देना होगा, यह पहले से जानना ज़रूरी है। यह कैलकुलेटर स्लाइडर के साथ तुरंत मूलधन और ब्याज का बँटवारा दिखाता है।",
      howToUse: [
        "लोन की राशि (Loan Amount) सेट करें।",
        "सालाना ब्याज दर (Interest Rate %) चुनें।",
        "लोन की अवधि (Years) बदलकर मासिक EMI और कुल ब्याज देखें।",
      ],
      example: "उदाहरण: ₹25,00,000 का लोन 8.5% ब्याज पर 10 साल के लिए लेने पर अनुमानित EMI लगभग ₹30,996/माह और कुल ब्याज करीब ₹12.2 लाख होगा।",
      privacyNote: "आपकी सभी संख्याएँ केवल आपके ब्राउज़र में प्रोसेस होती हैं।",
      limits: ["प्रोसेसिंग फीस, GST और बैंक शुल्क इसमें शामिल नहीं हैं — अंतिम राशि बैंक से कन्फ़र्म करें।"],
      faqs: [
        { q: "क्या ये बैंक का पक्का कोटेशन है?", a: "नहीं, यह प्लानिंग के लिए गणितीय अनुमान है।" },
        { q: "क्या मैं दूसरे देश की करेंसी में देख सकता हूँ?", a: "हाँ, ऊपर झंडे वाले बटन से INR, USD, EUR आदि चुनें।" },
      ],
    },
    {
      toolId: "cgpa-calculator",
      category: "calc",
      slug: "cgpa-to-percentage",
      name: "CGPA से प्रतिशत (%)",
      seoTitle: "CGPA से Percentage कैलकुलेटर — CBSE (×9.5), VTU, Anna व 4.0",
      metaDescription:
        "CBSE (×9.5), VTU, Anna University, 4.0 और 5.0 स्केल फॉर्मूले से अपना CGPA तुरंत प्रतिशत में बदलें।",
      h1: "CGPA से Percentage कैलकुलेटर",
      shortDesc: "CBSE, VTU, Anna, 4.0 और 5.0 स्केल से CGPA को % में बदलें।",
      about:
        "नौकरी, कॉलेज एडमिशन या स्कॉलरशिप फॉर्म भरते समय अक्सर CGPA की जगह Percentage माँगा जाता है। यहाँ आप अपने बोर्ड या यूनिवर्सिटी का सही फॉर्मूला चुनकर एक क्लिक में परिणाम कॉपी कर सकते हैं।",
      howToUse: [
        "अपनी यूनिवर्सिटी/बोर्ड का प्रीसेट चुनें (जैसे CBSE ×9.5)।",
        "अपना CGPA दर्ज करें।",
        "Copy बटन से प्रतिशत सीधे कॉपी करें।",
      ],
      example: "उदाहरण: CBSE (×9.5) के अनुसार 8.4 CGPA = 8.4 × 9.5 = 79.80%।",
      privacyNote: "आपके अंक कहीं स्टोर या भेजे नहीं जाते।",
      limits: ["अलग-अलग यूनिवर्सिटी के नियम बदल सकते हैं — अपनी मार्कशीट के पीछे लिखा आधिकारिक नियम ज़रूर देखें।"],
      faqs: [
        { q: "CBSE में CGPA से प्रतिशत कैसे निकालते हैं?", a: "आमतौर पर CGPA को 9.5 से गुणा किया जाता है।" },
        { q: "क्या 4.0 GPA स्केल भी है?", a: "हाँ, ऊपर 4.0 और 5.0 स्केल बटन मौजूद हैं।" },
      ],
    },
    {
      toolId: "percentage-calculator",
      category: "calc",
      slug: "percentage-calculator",
      name: "प्रतिशत कैलकुलेटर",
      seoTitle: "प्रतिशत (Percentage) कैलकुलेटर फ्री — X% of Y और % बदलाव",
      metaDescription:
        "X का Y%, कोई संख्या दूसरी का कितना प्रतिशत है, और प्रतिशत वृद्धि या कमी तुरंत निकालें।",
      h1: "ऑनलाइन प्रतिशत (Percentage) कैलकुलेटर",
      shortDesc: "किसी भी संख्या का प्रतिशत, अनुपात और बदलाव तुरंत जानें।",
      about:
        "पढ़ाई, डिस्काउंट, सैलरी हाइक या बिज़नेस हिसाब के लिए बस दो नंबर (A और B) भरें और एक साथ तीनों ज़रूरी प्रतिशत परिणाम पाएं।",
      howToUse: [
        "'Value A' में पहली संख्या डालें।",
        "'Value B' में दूसरी संख्या डालें।",
        "नीचे तीनों बॉक्स में तुरंत उत्तर देखें।",
      ],
      example: "उदाहरण: A = 15 और B = 1000 डालने पर 15% of 1000 = 150.00 दिखेगा।",
      privacyNote: "पूरा कैलकुलेशन आपके ब्राउज़र में तुरंत होता है।",
      limits: ["प्रतिशत अनुपात में B = 0 न रखें।"],
      faqs: [
        { q: "क्या मोबाइल पर तेज़ चलता है?", a: "हाँ, बिना ऐप डाउनलोड सीधे ब्राउज़र में।" },
        { q: "क्या डिस्काउंट निकालने के लिए भी सही है?", a: "हाँ, A में छूट % और B में कीमत डालकर बचत देख सकते हैं।" },
      ],
    },
    {
      toolId: "qr-generator",
      category: "util",
      slug: "qr-code-generator",
      name: "QR कोड जनरेटर",
      seoTitle: "फ्री QR कोड जनरेटर (लोगो के साथ) — URL, UPI और Wi-Fi",
      metaDescription:
        "वेबसाइट, UPI पेमेंट या Wi-Fi के लिए बिना एक्सपायर होने वाला कस्टम रंग और लोगो वाला PNG QR कोड बनाएँ।",
      h1: "फ्री QR कोड जनरेटर (Logo, URL, UPI व Wi-Fi)",
      shortDesc: "URL, UPI ID और Wi-Fi के लिए लोगो वाला स्कैनेबल PNG QR कोड बनाएँ।",
      about:
        "दुकान के UPI पेमेंट, बिज़नेस कार्ड, पोस्टर या Wi-Fi शेयर करने के लिए हाई-एयरर-करेक्शन (Level H) स्टैटिक QR कोड बनाएँ। ये कोड कभी एक्सपायर नहीं होते और कोई थर्ड-पार्टी ट्रैकिंग नहीं लगती।",
      howToUse: [
        "मोड चुनें: URL, UPI या Wi-Fi और जानकारी भरें।",
        "पसंद का रंग चुनें और चाहें तो बीच में लोगो जोड़ें।",
        "PNG डाउनलोड करके प्रिंट से पहले मोबाइल कैमरे से एक बार टेस्ट स्कैन करें।",
      ],
      example: "उदाहरण: UPI टैब चुनें, अपनी UPI ID भरें, और दुकान पर लगाने के लिए साफ PNG QR डाउनलोड करें।",
      privacyNote: "QR कोड सीधे आपके ब्राउज़र में बनता है — UPI जानकारी कहीं भेजी नहीं जाती।",
      limits: ["प्रिंट करने से पहले कम से कम एक फ़ोन कैमरे से स्कैन करके जाँच लें।"],
      faqs: [
        { q: "क्या ये QR कोड एक्सपायर होते हैं?", a: "नहीं। ये स्टैटिक QR कोड हमेशा काम करते हैं।" },
        { q: "क्या लोगो लगाने से QR खराब होगा?", a: "नहीं, Level H एरर करेक्शन के कारण कोड आसानी से स्कैन होता है।" },
      ],
    },
  ],
};

export function getLocalizedTool(
  lang: string,
  category: string,
  slug: string
): LocalizedToolContent | undefined {
  const list = LOCALIZED_TOOLS[lang as Phase2Lang];
  if (!list) return undefined;
  return list.find((t) => t.category === category && t.slug === slug);
}

export function getLocalizedToolHref(lang: Phase2Lang, item: Pick<LocalizedToolContent, "category" | "slug">): string {
  return `/${lang}/tools/${item.category}/${item.slug}`;
}

export function hasLocalizedVersion(lang: string, category: string, slug: string): boolean {
  return Boolean(getLocalizedTool(lang, category, slug));
}

/**
 * Exact reciprocal hreflang map for a tool ONLY listing versions that truly exist
 * (Rule #4 of client guide — never emit hreflang for untranslated pages!).
 */
export function getToolHreflangAlternates(
  category: string,
  slug: string
): Record<string, string> | undefined {
  const enUrl = `https://ilovefreetool.in/tools/${category}/${slug}`;
  const available = PHASE2_LANGS.filter((l) => hasLocalizedVersion(l, category, slug));
  if (available.length === 0) return undefined;

  const map: Record<string, string> = {
    "en-IN": enUrl,
  };
  for (const l of available) {
    map[PHASE2_LANG_META[l].hreflang] = `https://ilovefreetool.in/${l}/tools/${category}/${slug}`;
  }
  map["x-default"] = enUrl;
  return map;
}

export function getAllLocalizedToolParams(): { lang: Phase2Lang; category: CategoryId; slug: string }[] {
  const out: { lang: Phase2Lang; category: CategoryId; slug: string }[] = [];
  for (const lang of PHASE2_LANGS) {
    for (const item of LOCALIZED_TOOLS[lang]) {
      out.push({ lang, category: item.category, slug: item.slug });
    }
  }
  return out;
}
