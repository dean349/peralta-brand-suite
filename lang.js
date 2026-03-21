/**
 * Peralta Car Sale — Brand Suite Language Toggle
 * EN (default) ↔ ES (Español)
 * Strategy: DOM text-node walker (no data-i18n needed on reference pages)
 * + data-i18n support for tool pages (post-builder, content-assistant)
 */
(function () {
  'use strict';

  let lang = localStorage.getItem('pcs_suite_lang') || 'en';

  // ── NAV LINK TRANSLATIONS (href-matched, no HTML changes) ─────────────────
  const NAV = {
    'brand-guidelines.html': { en: 'Guidelines',             es: 'Directrices' },
    'brand-kit.html':        { en: 'Brand Kit',              es: 'Kit de Marca' },
    'style-guide.html':      { en: 'Style Guide',            es: 'Guía de Estilo' },
    'social-guide.html':     { en: 'Social Guide',           es: 'Guía Social' },
    'post-builder.html':     { en: '⚡ Post Builder',        es: '⚡ Constructor de Posts' },
    'content-assistant.html':{ en: '🧠 Content Assistant',  es: '🧠 Asistente de Contenido' },
  };

  // ── PAGE-ID TRANSLATIONS (prefix-matched) ─────────────────────────────────
  const PAGE_IDS = {
    '01 — Brand Guidelines':              { es: '01 — Directrices de Marca' },
    '02 — Brand Kit':                     { es: '02 — Kit de Marca' },
    '03 — Style Guide':                   { es: '03 — Guía de Estilo' },
    '04 — Social Media Guide':            { es: '04 — Guía de Redes Sociales' },
    '05 — Post Builder':                  { es: '05 — Constructor de Posts' },
    '06 — Content Creation Assistant':    { es: '06 — Asistente de Creación de Contenido' },
  };

  // ── FULL TEXT REPLACEMENT DICTIONARY ─────────────────────────────────────
  // Maps English text (exact or trimmed) → Spanish translation
  // Covers headings, labels, sidebar items, section tags, card titles, body text
  const PHRASES = {

    // ── Logo / Common ──
    'Brand Suite':          'Suite de Marca',
    'Brand Guidelines':     'Directrices de Marca',
    'Brand Kit':            'Kit de Marca',
    'Style Guide':          'Guía de Estilo',
    'Social Media Guide':   'Guía de Redes Sociales',
    'Content Creation Assistant': 'Asistente de Creación de Contenido',
    'Post Builder':         'Constructor de Posts',

    // ── brand-guidelines.html ──────────────────────────────────────────────
    'Who We Are & What We Stand For': 'Quiénes Somos y Qué Representamos',
    "Peralta Car Sale's foundational brand principles — our mission, values, positioning, and the community we serve.":
      'Los principios fundamentales de marca de Peralta Car Sale — nuestra misión, valores, posicionamiento y la comunidad a la que servimos.',
    'Foundation':               'Fundación',
    'Mission & Vision':         'Misión y Visión',
    'Core Values':              'Valores Fundamentales',
    'Brand Persona':            'Personalidad de Marca',
    'Identity':                 'Identidad',
    'Brand Positioning':        'Posicionamiento de Marca',
    'Competitive Matrix':       'Matriz Competitiva',
    'The Problem We Solve':     'El Problema Que Resolvemos',
    'Other Docs':               'Otros Documentos',
    // NOTE: '→ Brand Kit', '→ Style Guide', '→ Social Guide' sidebar links
    // are handled exclusively by applyNav() via href-matching.
    // DO NOT add them here — it causes a double-translation / broken-revert conflict.
    // Mission section
    'Mission & Vision':         'Misión y Visión',
    'Mission · What We Do Now': 'Misión · Lo Que Hacemos Ahora',
    "Vision · What We're Building Toward": 'Visión · Hacia Dónde Vamos',
    'Treat Every Customer Like Family': 'Tratar a Cada Cliente Como Familia',
    'To provide quality pre-owned vehicles and complete automotive services to the Lake Worth community — with honesty, transparent pricing, bilingual support, and zero pressure. We make car ownership accessible to everyone regardless of credit history.':
      'Proveer vehículos pre-owned de calidad y servicios automotrices completos a la comunidad de Lake Worth — con honestidad, precios transparentes, apoyo bilingüe y cero presión. Hacemos que la propiedad de un auto sea accesible para todos, independientemente del historial crediticio.',
    "Palm Beach County's Most Trusted Independent Dealer":
      'El Concesionario Independiente Más Confiable del Condado de Palm Beach',
    'To become the go-to bilingual automotive resource for all of South Florida — where every customer, regardless of language or credit background, feels welcomed, respected, and drives away confident in their purchase.':
      'Convertirse en el recurso automotriz bilingüe de referencia para todo el sur de Florida — donde cada cliente, sin importar su idioma o historial crediticio, se sienta bienvenido, respetado y se vaya con confianza en su compra.',
    // Core Values
    '🤝 Honesty First':         '🤝 Honestidad Primero',
    'Transparent pricing, clear contracts, no hidden fees — ever. We explain every line of your deal. No bait-and-switch, no pressure tactics.':
      'Precios transparentes, contratos claros, sin cargos ocultos — nunca. Explicamos cada línea de tu trato. Sin engaños, sin tácticas de presión.',
    '💬 Bilingual & Welcoming': '💬 Bilingüe y Acogedor',
    'We serve our entire community in English & Spanish. Every customer is welcomed at PCS — no language barrier, no second-class service.':
      'Servimos a toda nuestra comunidad en inglés y español. Todo cliente es bienvenido en PCS — sin barreras de idioma, sin servicio de segunda clase.',
    '🔧 Full-Service Commitment': '🔧 Compromiso de Servicio Completo',
    'Sales, financing, mechanical repair, and body & paint — one trusted location for all your automotive needs. We don\'t just sell; we keep you moving.':
      'Ventas, financiamiento, reparación mecánica, pintura y carrocería — un lugar de confianza para todas tus necesidades automotrices. No solo vendemos; te mantenemos en movimiento.',
    '💙 Community Proud':       '💙 Orgullosos de Nuestra Comunidad',
    'We are neighbors in Lake Worth, proudly serving Palm Beach County. We reinvest in the community that trusts us — your success is our success.':
      'Somos vecinos en Lake Worth, orgullosamente sirviendo al Condado de Palm Beach. Reinvertimos en la comunidad que confía en nosotros — tu éxito es nuestro éxito.',
    // Brand Persona
    'If Peralta Car Sale were a person, they would be described as:':
      'Si Peralta Car Sale fuera una persona, sería descrita como:',
    'Trustworthy':              'Confiable',
    'Keeps every promise. No surprises after you sign.': 'Cumple cada promesa. Sin sorpresas después de firmar.',
    'Bilingual':                'Bilingüe',
    'Comfortable in two languages, two cultures. Truly inclusive.': 'Cómodo en dos idiomas, dos culturas. Verdaderamente inclusivo.',
    'Community-Rooted':         'Arraigado en la Comunidad',
    'A real neighbor — not a chain store. Personal and accountable.': 'Un verdadero vecino — no una cadena comercial. Personal y responsable.',
    'Empowering':               'Empoderador',
    'Makes the car-buying process easy and confident, even for bad credit.': 'Hace que el proceso de compra sea fácil y seguro, incluso con mal crédito.',
    'Expert':                   'Experto',
    'Knowledgeable in sales, mechanics, and body work. One-stop expertise.': 'Con conocimientos en ventas, mecánica y carrocería. Experticia en un solo lugar.',
    'Direct':                   'Directo',
    'Straightforward pricing. Says what it means, means what it says.': 'Precios directos. Dice lo que significa, significa lo que dice.',
    // Brand Positioning
    'Positioning Statement':    'Declaración de Posicionamiento',
    '"For bilingual South Florida families who need a reliable vehicle and honest automotive service, Peralta Car Sale is the independent dealer that delivers fair pricing, full service under one roof, and a genuine community connection — in both English and Spanish."':
      '"Para familias bilingües del sur de Florida que necesitan un vehículo confiable y servicio automotriz honesto, Peralta Car Sale es el concesionario independiente que ofrece precios justos, servicio completo bajo un mismo techo y una conexión genuina con la comunidad — tanto en inglés como en español."',
    'Target Market':            'Mercado Objetivo',
    'Bilingual EN/ES families in Lake Worth & Palm Beach County with budgets of $12K–$45K':
      'Familias bilingües EN/ES en Lake Worth y el Condado de Palm Beach con presupuestos de $12K–$45K',
    'Key Differentiator':       'Diferenciador Clave',
    'True bilingual service + full repair & paint shop + no-interest financing under one roof':
      'Servicio verdaderamente bilingüe + taller completo de reparación y pintura + financiamiento sin interés bajo un mismo techo',
    'Brand Promise':            'Promesa de Marca',
    '"Treated like family" — honest, respectful, and personalized from first call to final signature':
      '"Tratado como familia" — honesto, respetuoso y personalizado desde la primera llamada hasta la firma final',
    // Competitive Matrix
    'Feature / Capability':         'Característica / Capacidad',
    'Large Franchised Dealer':       'Concesionario Franquiciado Grande',
    'Generic Buy Here Pay Here':     'Compra Aquí Paga Aquí Genérico',
    'True Bilingual Service (EN/ES)':'Servicio Verdaderamente Bilingüe (EN/ES)',
    'No-Interest Financing':         'Financiamiento Sin Interés',
    'On-Site Auto Repair Shop':      'Taller de Reparación Automotriz en Sitio',
    'Paint & Body Shop On-Site':     'Taller de Pintura y Carrocería en Sitio',
    'Independent / No-Pressure Sales': 'Ventas Independientes / Sin Presión',
    'Transparent / Honest Pricing':  'Precios Transparentes / Honestos',
    'Bad Credit Welcome':            'Mal Crédito Bienvenido',
    'WhatsApp / Virtual Walkthroughs':'WhatsApp / Recorridos Virtuales',
    '5-Star Google Rating':          'Calificación de 5 Estrellas en Google',
    'Community / Neighborhood Feel': 'Ambiente Comunitario / de Vecindario',
    // The Problem We Solve
    'What PCS exists to fight against in the automotive industry:':
      'Lo que PCS existe para combatir en la industria automotriz:',
    'Hidden Fees & Surprise Charges':'Cargos Ocultos y Sorpresas',
    'Customers arrive for an advertised price and leave paying thousands more. At PCS, the price you see is the price you pay — explained line by line.':
      'Los clientes llegan por un precio anunciado y se van pagando miles más. En PCS, el precio que ves es el precio que pagas — explicado línea por línea.',
    'Language Barriers at Dealerships':'Barreras de Idioma en Concesionarios',
    'Spanish-speaking families are often underserved or rushed through processes they don\'t fully understand. PCS offers complete, natural bilingual service — not just a translated brochure.':
      'Las familias hispanohablantes suelen recibir un servicio deficiente o se les apresura a través de procesos que no entienden completamente. PCS ofrece un servicio bilingüe completo y natural — no solo un folleto traducido.',
    'Credit Discrimination':         'Discriminación Crediticia',
    'People with bad credit or no credit history are turned away or charged predatory interest rates. PCS offers zero-interest financing options and accepts all credit types.':
      'Las personas con mal crédito o sin historial crediticio son rechazadas o se les cobran tasas de interés abusivas. PCS ofrece opciones de financiamiento sin interés y acepta todo tipo de crédito.',
    'High-Pressure Sales Tactics':   'Tácticas de Ventas de Alta Presión',
    'Aggressive, manipulative salespeople who prioritize commission over customer wellbeing. PCS is zero-pressure — you drive away when you\'re ready, not when we need our numbers.':
      'Vendedores agresivos y manipuladores que priorizan la comisión sobre el bienestar del cliente. PCS es sin presión — te vas cuando estás listo, no cuando necesitamos nuestros números.',
    'Fragmented Automotive Services':'Servicios Automotrices Fragmentados',
    'Buying a car at one place, getting repairs somewhere else, and body work at a third location creates hassle and inconsistent trust. PCS is one address for everything.':
      'Comprar un auto en un lugar, hacer reparaciones en otro y trabajo de carrocería en un tercer lugar genera complicaciones y confianza inconsistente. PCS es una dirección para todo.',

    // ── brand-kit.html ─────────────────────────────────────────────────────
    'Colour System':            'Sistema de Colores',
    'Color System':             'Sistema de Colores',
    'Typography':               'Tipografía',
    'Logo System':              'Sistema de Logo',
    'Iconography':              'Iconografía',
    'Design Tokens':            'Tokens de Diseño',
    'Photography Style':        'Estilo Fotográfico',
    'Primary Palette':          'Paleta Principal',
    'Secondary Palette':        'Paleta Secundaria',
    'Neutral Palette':          'Paleta Neutral',
    'Primary Font':             'Fuente Principal',
    'Secondary Font':           'Fuente Secundaria',
    'Font Weights':             'Pesos de Fuente',
    'Heading Styles':           'Estilos de Encabezado',
    'Primary Logo':             'Logo Principal',
    'Logo Variations':          'Variaciones de Logo',
    'Clear Space':              'Espacio Libre',
    'Do Not':                   'No Hacer',
    'Minimum Size':             'Tamaño Mínimo',
    'Logo Usage':               'Uso del Logo',
    'Correct Usage':            'Uso Correcto',
    'Incorrect Usage':          'Uso Incorrecto',
    'Brand Colors':             'Colores de Marca',
    'Brand Fonts':              'Fuentes de Marca',

    // ── style-guide.html ───────────────────────────────────────────────────
    'Voice, Tone & Language':    'Voz, Tono e Idioma',
    'Brand Voice Pillars':       'Pilares de Voz de Marca',
    'Bilingual Rules':           'Reglas Bilingües',
    'Voice & Tone':              'Voz y Tono',
    'Language':                  'Idioma',
    'Copy Templates':            'Plantillas de Copia',
    '→ Guidelines':              '→ Directrices',
    'How Peralta Car Sale communicates — the words we use, the tone we strike, and the bilingual standards that make us uniquely welcoming.':
      'Cómo se comunica Peralta Car Sale — las palabras que usamos, el tono que adoptamos y los estándares bilingües que nos hacen únicamente acogedores.',
    'Writing Style':            'Estilo de Escritura',
    'Tone of Voice':            'Tono de Voz',
    'Content Principles':       'Principios de Contenido',
    'Copywriting Rules':        'Reglas de Redacción',
    'Words We Use':             'Palabras Que Usamos',
    'Words We Avoid':           'Palabras Que Evitamos',
    'Social Media Tone':        'Tono en Redes Sociales',
    'Email Tone':               'Tono en Correos',
    'Do Say':                   'Di Esto',
    "Don't Say":                'No Digas Esto',
    'Examples':                 'Ejemplos',
    'Always':                   'Siempre',
    'Never':                    'Nunca',
    'Voice & Tone Guide':       'Guía de Voz y Tono',
    'Content Examples':         'Ejemplos de Contenido',
    'Messaging Framework':      'Marco de Mensajería',
    // ── social-guide.html ──────────────────────────────────────────────────
    // Page title & intro
    'Platform Strategy & Content System': 'Estrategia de Plataforma y Sistema de Contenido',
    'How Peralta Car Sale dominates every platform — with live mockups using real vehicle photos for every format: IG Posts, Stories, Reels, Carousels, Facebook, and TikTok.':
      'Cómo Peralta Car Sale domina cada plataforma — con maquetas en vivo usando fotos reales de vehículos para cada formato: Posts de IG, Stories, Reels, Carruseles, Facebook y TikTok.',
    // CTA block
    'Interactive Post Builder — Try It Now': 'Constructor de Posts Interactivo — Pruébalo Ahora',
    'Choose your platform, fill in vehicle details, upload a photo → instantly generates a live mockup + brand-voice caption in English or Spanish. Download as PNG or share directly to Facebook & TikTok.':
      'Elige tu plataforma, completa los detalles del vehículo, sube una foto → genera instantáneamente una maqueta en vivo + pie de foto en voz de marca en inglés o español. Descarga como PNG o comparte directamente en Facebook y TikTok.',
    'OPEN POST BUILDER →': 'ABRIR CONSTRUCTOR →',
    // Sidebar labels
    'Strategy':              'Estrategia',
    'Weekly Calendar':       'Calendario Semanal',
    'Hashtag System':        'Sistema de Hashtags',
    'Feed Posts':            'Posts del Feed',
    'Stories':               'Historias',
    'Reels':                 'Reels',
    'Carousels':             'Carruseles',
    'Other Platforms':       'Otras Plataformas',
    'Facebook Posts':        'Posts de Facebook',
    'TikTok Videos':         'Videos de TikTok',
    'Execution':             'Ejecución',
    'Hook Formulas':         'Fórmulas de Hook',
    'Post Templates':        'Plantillas de Posts',
    'Measurement':           'Medición',
    'KPI Tracking':          'Seguimiento de KPIs',
    // Platform strategy section
    'Platform Strategy':     'Estrategia de Plataforma',
    'Platform Overview':     'Resumen de Plataformas',
    'Priority 1':            'Prioridad 1',
    'Priority 2':            'Prioridad 2',
    'Primary visual channel. Show off vehicles, post videos, build brand aesthetic, and drive DMs for inquiries. Our handle: @peraltacarsales':
      'Canal visual principal. Muestra vehículos, publica videos, construye la estética de marca y genera DMs para consultas. Nuestra cuenta: @peraltacarsales',
    '📅 4–6 posts/week':    '📅 4–6 posts/semana',
    'Best times: Tue–Fri 6–8pm · Sat 10am–12pm': 'Mejores horarios: Mar–Vie 6–8pm · Sáb 10am–12pm',
    'Community engagement, marketplace listings, and reaching bilingual families 30–55. Key for reviews, local reach, and Spanish-language community.':
      'Participación comunitaria, listados en marketplace y alcanzar familias bilingües de 30–55 años. Clave para reseñas, alcance local y comunidad hispanohablante.',
    '📅 3–5 posts/week':    '📅 3–5 posts/semana',
    'Best times: Wed–Sat · 12pm–3pm': 'Mejores horarios: Mié–Sáb · 12pm–3pm',
    'Highest-converting channel. One-on-one customer conversations, vehicle walkthroughs, appointment confirmations, and after-sale follow-up.':
      'Canal de mayor conversión. Conversaciones individuales con clientes, recorridos por vehículos, confirmaciones de citas y seguimiento post-venta.',
    '📅 Respond within 2hrs':'📅 Responder en menos de 2 hrs',
    'Keep WhatsApp Business profile complete with hours': 'Mantener el perfil de WhatsApp Business completo con horarios',
    'Short-form video for vehicle walkthroughs, before/after body shop reveals, financing explainers, and bilingual educational content. High organic reach potential.':
      'Video de formato corto para recorridos de vehículos, revelaciones de taller antes/después, explicaciones de financiamiento y contenido educativo bilingüe. Alto potencial de alcance orgánico.',
    '📅 1–2 Reels/week':    '📅 1–2 Reels/semana',
    'Update photos weekly, respond to every review within 24 hours, post vehicle highlights as Google Posts to maintain SEO ranking for "used cars Lake Worth FL".':
      'Actualizar fotos semanalmente, responder cada reseña en 24 horas, publicar destacados de vehículos como Google Posts para mantener el posicionamiento SEO por "autos usados Lake Worth FL".',
    '📅 2–3 updates/week':  '📅 2–3 actualizaciones/semana',
    'Instagram Reels / TikTok': 'Instagram Reels / TikTok',
    'Google Business Profile': 'Perfil de Negocio en Google',
    // Content pillars section
    'Content Pillars':       'Pilares de Contenido',
    'All social content falls into one of these five categories. Maintain the percentage mix to keep the feed balanced.':
      'Todo el contenido social se enmarca en una de estas cinco categorías. Mantener la mezcla porcentual para equilibrar el feed.',
    '🚗 Inventory Showcase': '🚗 Exhibición de Inventario',
    '💡 Educational Content':'💡 Contenido Educativo',
    '⭐ Social Proof':       '⭐ Prueba Social',
    '🏘️ Community':         '🏘️ Comunidad',
    '🔧 Behind the Scenes': '🔧 Detrás de Cámaras',
    'Vehicle photos, walkthroughs, spec posts':  'Fotos de vehículos, recorridos, posts de especificaciones',
    'Tips on financing, buying, credit repair':  'Consejos sobre financiamiento, compra, reparación de crédito',
    'Customer reviews, delivery moments':        'Reseñas de clientes, momentos de entrega',
    'Lake Worth news, local love':               'Noticias de Lake Worth, amor local',
    'Body shop before/after, shop life':         'Antes/después del taller, vida en el taller',
    // Hashtag section
    'Hashtag System':        'Sistema de Hashtags',
    'Click any hashtag to copy it. Use 8–15 per post — mix branded, local, and niche.':
      'Haz clic en cualquier hashtag para copiarlo. Usa 8–15 por post — combina marca, local y nicho.',
    '🥇 Branded (Always Use)': '🥇 De Marca (Usar Siempre)',
    '📍 Local (High Priority)':'📍 Local (Alta Prioridad)',
    '🚗 Automotive':         '🚗 Automotriz',
    '🌍 Bilingual / Spanish':'🌍 Bilingüe / Español',
    // Hook formulas section
    'Caption Hook Formulas': 'Fórmulas de Hook para Captions',
    'The first line of every caption must hook — stop the scroll. Use these proven openers.':
      'La primera línea de cada caption debe enganchar — detener el scroll. Usa estos openers probados.',
    'Hook 01 — The Reveal':              'Hook 01 — La Revelación',
    'Hook 02 — The Question':            'Hook 02 — La Pregunta',
    'Hook 03 — The Myth Bust':           'Hook 03 — El Mito Roto',
    'Hook 04 — The Before/After':        'Hook 04 — El Antes/Después',
    'Hook 05 — The Bilingual Opener (Spanish)': 'Hook 05 — El Opener Bilingüe (Español)',
    'Hook 06 — The Social Proof':        'Hook 06 — La Prueba Social',
    // Caption templates section
    'Full Caption Templates':            'Plantillas Completas de Captions',
    'Template 01 — Vehicle Feature Post (EN)': 'Plantilla 01 — Post de Vehículo Destacado (EN)',
    'Template 02 — Vehicle Feature Post (ES)': 'Plantilla 02 — Post de Vehículo Destacado (ES)',
    'Template 03 — Customer Delivery / 5-Star Post': 'Plantilla 03 — Entrega a Cliente / Post 5 Estrellas',
    // IG Feed Posts section
    'Instagram Feed Posts':              'Posts del Feed de Instagram',
    'Square or portrait format. 4–6x/week. Best times: Tue–Fri 6–8pm · Sat 10am–noon.':
      'Formato cuadrado o retrato. 4–6x/semana. Mejores horarios: Mar–Vie 6–8pm · Sáb 10am–12pm.',
    'Format Rules':          'Reglas de Formato',
    'Square (1:1) or portrait (4:5). Always real vehicle photos. Price overlays only for promotions or price drops.':
      'Cuadrado (1:1) o retrato (4:5). Siempre fotos reales del vehículo. Superposiciones de precio solo para promociones o bajadas de precio.',
    'Caption Structure':     'Estructura del Caption',
    'Hook line → specs → 3 bullet benefits → CTA → hashtags at bottom. Keep under 150 words.':
      'Línea de hook → especificaciones → 3 beneficios → CTA → hashtags al final. Mantener menos de 150 palabras.',
    'Engagement Trigger':    'Disparador de Interacción',
    'End every caption with a question or "DM us" — comments boost algorithm reach dramatically.':
      'Terminar cada caption con una pregunta o "Escríbenos" — los comentarios aumentan el alcance del algoritmo drásticamente.',
    'Post 01 — New Arrival': 'Post 01 — Nueva Llegada',
    'Post 02 — Budget Pick': 'Post 02 — Opción Económica',
    'Post 03 — En Español':  'Post 03 — En Español',
    'Post 04 — SUV Lifestyle':'Post 04 — Estilo de Vida SUV',
    // IG Stories section
    'Instagram Stories':     'Historias de Instagram',
    '9:16 vertical format. Post 2–4 Stories/day. Disappears in 24hrs — use for daily inventory, polls, and behind-the-scenes.':
      'Formato vertical 9:16. Publicar 2–4 Historias/día. Desaparece en 24 hrs — usar para inventario diario, encuestas y detrás de cámaras.',
    'Best Story Types':      'Mejores Tipos de Historia',
    'New arrival alert · Price drop · Poll ("Would you drive this?") · Customer delivery · Body shop reveal · Q&A sticker':
      'Alerta de nueva llegada · Bajada de precio · Encuesta ("¿Manejarías esto?") · Entrega a cliente · Revelación del taller · Sticker de preguntas',
    'Algorithm Trick':       'Truco del Algoritmo',
    'Poll sticker responses move you to the top of followers\' feeds. Always add a poll to inventory stories — free reach multiplier.':
      'Las respuestas al sticker de encuesta te mueven al tope del feed de los seguidores. Siempre añadir una encuesta a las historias de inventario — multiplicador de alcance gratuito.',
    'Story Highlights':      'Destacados de Historias',
    "Save into permanent Highlights: 🚗 Inventory · 💳 Financing · ⭐ Reviews · 🔧 Body Shop · 📸 Behind the Scenes":
      "Guardar en Destacados permanentes: 🚗 Inventario · 💳 Financiamiento · ⭐ Reseñas · 🔧 Taller · 📸 Detrás de Cámaras",
    'Story 01 — New Arrival':'Historia 01 — Nueva Llegada',
    'Story 02 — Poll':       'Historia 02 — Encuesta',
    'Story 03 — Price Drop': 'Historia 03 — Bajada de Precio',
    'Story 04 — En Español': 'Historia 04 — En Español',
    // IG Reels section
    'Instagram Reels':       'Reels de Instagram',
    '9:16 short-form video. Highest organic reach of any IG format. 1–3 Reels/week. Hook in first 2 seconds or viewers skip.':
      'Video de formato corto 9:16. Mayor alcance orgánico de todos los formatos de IG. 1–3 Reels/semana. Hook en los primeros 2 segundos o los espectadores pasan.',
    'Top Reel Formats':      'Mejores Formatos de Reels',
    'Vehicle walk-around · Body shop before/after · Customer handover · "How financing works" · Interior tour · Day at the lot':
      'Recorrido por el vehículo · Antes/después del taller · Entrega al cliente · "Cómo funciona el financiamiento" · Tour interior · Día en el lote',
    'Video Formula':         'Fórmula de Video',
    'Hook (0–2s) → Show (2–10s) → Benefit (10–15s) → CTA (last 3s). Add text captions — 85% watch without sound.':
      'Hook (0–2s) → Mostrar (2–10s) → Beneficio (10–15s) → CTA (últimos 3s). Agregar subtítulos — el 85% mira sin sonido.',
    'Audio Strategy':        'Estrategia de Audio',
    'Use trending audio from IG library. Upbeat for new arrivals · Smooth for luxury SUVs · Motivational for financing wins.':
      'Usar audio de tendencia de la biblioteca de IG. Animado para nuevas llegadas · Suave para SUVs de lujo · Motivacional para logros de financiamiento.',
    'Reel 01 — Walk-Around': 'Reel 01 — Recorrido',
    'Reel 02 — Body Shop Reveal': 'Reel 02 — Revelación del Taller',
    'Reel 03 — Financing POV': 'Reel 03 — POV Financiamiento',
    'Reel 04 — En Español':  'Reel 04 — En Español',
    'Hook Script':           'Script de Hook',
    'Script':                'Script',
    // Weekly Calendar section
    'Weekly Content Calendar': 'Calendario de Contenido Semanal',
    'A repeatable weekly posting cadence. Batch-create content on Monday mornings — schedule the week in 2 hours.':
      'Una cadencia semanal repetible de publicaciones. Crear contenido en lote los lunes por la mañana — programar la semana en 2 horas.',
    'Day':                   'Día',
    'WhatsApp':              'WhatsApp',
    'Monday':                'Lunes',
    'Tuesday':               'Martes',
    'Wednesday':             'Miércoles',
    'Thursday':              'Jueves',
    'Friday':                'Viernes',
    'Saturday':              'Sábado',
    'Sunday':                'Domingo',
    'New arrival feed post': 'Post de nueva llegada',
    'Marketplace listing':   'Listado en marketplace',
    'Car reveal video':      'Video de revelación de auto',
    'Weekend follow-ups':    'Seguimientos del fin de semana',
    '2–3 Stories (polls)':   '2–3 Historias (encuestas)',
    'Spanish community post':'Post de comunidad en español',
    'Carousel (vehicle tour)': 'Carrusel (tour del vehículo)',
    '5-star review share':   'Compartir reseña de 5 estrellas',
    'POV or financing tip':  'POV o consejo de financiamiento',
    'Broadcast: featured vehicle': 'Difusión: vehículo destacado',
    'Reel (walk-around)':    'Reel (recorrido)',
    'Body shop before/after':'Antes/después del taller',
    'Feed post + Stories':   'Post del feed + Historias',
    'Weekend deal post':     'Post de oferta del fin de semana',
    'Bilingual real talk':   'Conversación real bilingüe',
    'Weekend availability msg': 'Mensaje de disponibilidad del fin de semana',
    'BTS at the lot / Stories': 'Detrás de cámaras en el lote / Historias',
    'Live inventory update': 'Actualización de inventario en vivo',
    'Day at the lot':        'Día en el lote',
    'Quote or community story': 'Cita o historia comunitaria',
    'Confirm Mon appointments': 'Confirmar citas del lunes',
    // KPI section
    'KPI Tracking & Goals':  'Seguimiento de KPIs y Metas',
    'Metric':                'Métrica',
    'Current Goal':          'Meta Actual',
    'Review Frequency':      'Frecuencia de Revisión',
    'Follower growth rate':  'Tasa de crecimiento de seguidores',
    'Avg. post engagement rate': 'Tasa promedio de interacción por post',
    'DMs / inquiries from posts': 'DMs / consultas desde posts',
    'Page reach (organic)':  'Alcance de página (orgánico)',
    'Marketplace leads':     'Prospectos del marketplace',
    'Avg. response time':    'Tiempo promedio de respuesta',
    'Conversations → test drives': 'Conversaciones → pruebas de manejo',
    'Monthly profile views': 'Vistas mensuales del perfil',
    'Star rating maintenance': 'Mantenimiento de calificación',
    'Monthly':               'Mensual',
    'Weekly':                'Semanal',
    'Daily':                 'Diario',
    // Social guide generic terms already in list
    'Social Media Overview': 'Resumen de Redes Sociales',
    'Instagram Strategy':    'Estrategia de Instagram',
    'Facebook Strategy':     'Estrategia de Facebook',
    'TikTok Strategy':       'Estrategia de TikTok',
    'Content Calendar':      'Calendario de Contenido',
    'Post Types':            'Tipos de Publicación',
    'Best Practices':        'Mejores Prácticas',
    'Content Types':         'Tipos de Contenido',
    'Posting Schedule':      'Horario de Publicación',
    'Hashtag Strategy':      'Estrategia de Hashtags',
    'Story Strategy':        'Estrategia de Historias',
    'Reel Strategy':         'Estrategia de Reels',
    'Carousel Strategy':     'Estrategia de Carruseles',
    'Launch the Interactive Post Builder': 'Abrir el Constructor de Posts Interactivo',
    'Open Post Builder →':   'Abrir Constructor de Posts →',
    '⚡ Open Post Builder →':'⚡ Abrir Constructor de Posts →',
    'Open Content Assistant →': 'Abrir Asistente de Contenido →',
    '🧠 Open Content Assistant →': '🧠 Abrir Asistente de Contenido →',

    // ── index.html ─────────────────────────────────────────────────────────
    // Nav
    'Brand Suite Home':              'Inicio de Suite de Marca',
    'Your complete brand management system':
      'Tu sistema completo de gestión de marca',
    'Home':                          'Inicio',
    '↗ Visit Site':                  '↗ Visitar Sitio',
    // Hero section
    'Official Brand Documentation':  'Documentación Oficial de Marca',
    'The complete brand identity system for Peralta Car Sale — Lake Worth\'s trusted bilingual used car dealership.':
      'El sistema completo de identidad de marca para Peralta Car Sale — el concesionario de autos usados bilingüe de confianza de Lake Worth.',
    '📋 v1.0 · 2026 · Internal Use': '📋 v1.0 · 2026 · Uso Interno',
    // Card 01 — Brand Guidelines
    'Brand Guidelines':              'Directrices de Marca',
    'Our story, mission, values, competitive positioning, and brand persona. The foundation of who we are and why we do it.':
      'Nuestra historia, misión, valores, posicionamiento competitivo y personalidad de marca. La base de quiénes somos y por qué lo hacemos.',
    'Mission':                       'Misión',
    'Values':                        'Valores',
    'Positioning':                   'Posicionamiento',
    'Voice':                         'Voz',
    'Open Guidelines →':             'Abrir Directrices →',
    // Card 02 — Brand Kit
    'Color palette, typography, logo usage rules, spacing, buttons, and UI components. Everything needed to build on-brand.':
      'Paleta de colores, tipografía, reglas de uso del logo, espaciado, botones y componentes de UI. Todo lo necesario para construir en línea con la marca.',
    'Colors':                        'Colores',
    'Logo Rules':                    'Reglas del Logo',
    'Open Brand Kit →':              'Abrir Kit de Marca →',
    // Card 03 — Style Guide
    'Style Guide':                   'Guía de Estilo',
    'Brand voice, tone, bilingual messaging rules, approved terminology, and content templates for consistent communication.':
      'Voz de marca, tono, reglas de mensajería bilingüe, terminología aprobada y plantillas de contenido para una comunicación consistente.',
    'Copy Voice':                    'Voz de Copia',
    'Tone Matrix':                   'Matriz de Tono',
    'Lexicon':                       'Léxico',
    'Open Style Guide →':            'Abrir Guía de Estilo →',
    // Card 04 — Social Media Guide
    'Social Media Guide':            'Guía de Redes Sociales',
    'Platform strategy for Instagram, Facebook & WhatsApp. Content pillars, post templates, hashtag system, and caption formulas.':
      'Estrategia de plataformas para Instagram, Facebook y WhatsApp. Pilares de contenido, plantillas de posts, sistema de hashtags y fórmulas de captions.',
    'Templates':                     'Plantillas',
    'Open Social Guide →':           'Abrir Guía Social →',

    // ── Shared / UI ────────────────────────────────────────────────────────
    'Good Morning':             'Buenos Días',
    'Good Afternoon':           'Buenas Tardes',
    'Good Evening':             'Buenas Noches',
    'Overview':                 'Resumen',
    'Introduction':             'Introducción',
    'Guidelines':               'Directrices',
    'Download':                 'Descargar',
    'Copy':                     'Copiar',
    'Share':                    'Compartir',
    'Export':                   'Exportar',
    'Generate':                 'Generar',
    'Back':                     'Atrás',
    'Next':                     'Siguiente',
    'Save':                     'Guardar',
    'Close':                    'Cerrar',
    'Open':                     'Abrir',
    'View':                     'Ver',
    'Edit':                     'Editar',
    'Settings':                 'Configuración',
    'English & Spanish':        'Inglés y Español',
    'English and Spanish':      'Inglés y Español',

    // ── content-assistant.html (form labels — using data-i18n is better but fallback) ──
    'Content Creation Assistant': 'Asistente de Creación de Contenido',
    'Describe what you need — get a full draft in seconds, in brand voice, ready to publish.':
      'Describe lo que necesitas — obtén un borrador completo en segundos, en voz de marca, listo para publicar.',
    'Content Topic':            'Tema del Contenido',
    'Content Purpose':          'Propósito del Contenido',
    'Target Audience':          'Audiencia Objetivo',
    'Content Type':             'Tipo de Contenido',
    'Content Style':            'Estilo de Contenido',
    'Need Images?':             '¿Necesitas Imágenes?',
    'Platform':                 'Plataforma',
    'Output Length':            'Extensión del Resultado',
    'Language':                 'Idioma',
    '⚡ Short':                 '⚡ Corto',
    '📄 Medium':                '📄 Medio',
    '📚 Long':                  '📚 Largo',
    'Generate Content':         'Generar Contenido',
    'Copy All':                 'Copiar Todo',
    'New Version':              'Nueva Versión',
    'Download .txt':            'Descargar .txt',
    'Turn into Post →':         'Convertir en Post →',
    '← Prev':                   '← Anterior',
    'Next →':                   'Siguiente →',
    'Your content will appear here': 'Tu contenido aparecerá aquí',
    'What this tool generates': 'Qué genera esta herramienta',
    '💼 Formal and Professional':   '💼 Formal y Profesional',
    '😄 Light and Humorous':        '😄 Ligero y Humorístico',
    '✨ Inspiring':                 '✨ Inspirador',
    '📊 Information Dense':         '📊 Denso en Información',
    '📖 Storytelling':              '📖 Narrativo',
    '🔥 Controversial / Bold':      '🔥 Controversial / Audaz',
    '🎓 Educational / How-To':      '🎓 Educativo / Instruccional',
    '💪 Motivational / Empowering': '💪 Motivacional / Empoderador',
    '🌿 Conversational / Natural':  '🌿 Conversacional / Natural',
    '✅ Yes':                        '✅ Sí',
    '✍️ No — text only':            '✍️ No — solo texto',
    '🤔 Maybe':                     '🤔 Tal vez',
    'General':                      'General',
    'Website / Blog':               'Sitio web / Blog',
    '📹 Video Script (TikTok / Reel / YouTube)':   '📹 Guión de Video (TikTok / Reel / YouTube)',
    '⚡ Short-Form Video Script (15–30 sec)':       '⚡ Guión de Video Corto (15–30 seg)',
    '📝 Blog Post':                                '📝 Artículo de Blog',
    '📰 Editorial Article':                        '📰 Artículo Editorial',
    '📧 Email Newsletter':                         '📧 Boletín de Correo',
    '💬 WhatsApp Broadcast':                       '💬 Difusión de WhatsApp',
    '📱 SMS / Text Message':                       '📱 SMS / Mensaje de Texto',
    '🐦 X / Twitter Post':                        '🐦 Post de X / Twitter',
    '📸 Social Media Caption (Image Only)':        '📸 Pie de Foto (Solo Imagen)',
    '🎙️ Podcast Episode Outline':                 '🎙️ Esquema de Episodio de Podcast',
    '💰 Ad Copy (Facebook / Google)':              '💰 Copia Publicitaria (Facebook / Google)',
    '🇺🇸 English':                                '🇺🇸 English',
    '🇲🇽 Español':                                '🇲🇽 Español',
    '🌎 Bilingual':                               '🌎 Bilingüe',

    // ── post-builder.html form labels ──────────────────────────────────────
    'Choose Platform':          'Elegir Plataforma',
    'Content Details':          'Detalles del Contenido',
    'Which social media platform for sharing?': '¿En qué red social compartirás?',
    'Please select':            'Por favor selecciona',
    'What is the main purpose of this post?': '¿Cuál es el propósito principal de este post?',
    'What tone do you like?':   '¿Qué tono prefieres?',
    '📣 Promote a product or vehicle':    '📣 Promover un producto o vehículo',
    '💡 Share knowledge and information': '💡 Compartir conocimiento e información',
    '💬 Spark interest and discussion':   '💬 Generar interés y discusión',
    '🎉 Entertain':                       '🎉 Entretener',
    '🎯 Be serious / address a concern':  '🎯 Ser serio / abordar una preocupación',
    '🤝 Build community and trust':       '🤝 Construir comunidad y confianza',
    '✏️ Other':                           '✏️ Otro',
    '😊 Friendly — warm, approachable, personal':  '😊 Amigable — cálido, accesible, personal',
    '💼 Professional — polished and credible':      '💼 Profesional — pulido y creíble',
    '😄 Humorous — fun, light, relatable':          '😄 Humorístico — divertido, ligero, cercano',
    '🎯 Serious — direct and no-nonsense':          '🎯 Serio — directo y sin rodeos',
    '✨ Creative — eye-catching and unique':        '✨ Creativo — llamativo y único',
    '🌿 Natural — casual and conversational':       '🌿 Natural — casual y conversacional',
    '💪 Empowering — motivating and uplifting':     '💪 Empoderador — motivador y edificante',
    '🔥 Urgent — act-now energy':                  '🔥 Urgente — energía de acción inmediata',
    '📖 Storytelling — narrative-driven':           '📖 Narrativo — impulsado por historias',
    '🎓 Educational — teach and inform':            '🎓 Educativo — enseñar e informar',
    '🔥 New Arrival':            '🔥 Nueva Llegada',
    '⬇️ Price Drop':             '⬇️ Bajada de Precio',
    '💳 Financing Offer':        '💳 Oferta de Financiamiento',
    '⭐ Customer Review / Testimonial': '⭐ Reseña / Testimonio de Cliente',
    '🎨 Body Shop / Repair':     '🎨 Taller de Carrocería / Reparación',
    '📷 Behind the Scenes':      '📷 Detrás de Cámaras',
    '🎓 Educational / Tips':     '🎓 Educativo / Consejos',
    '✏️ Custom Message':         '✏️ Mensaje Personalizado',
    'Vehicle Details':           'Detalles del Vehículo',
    '🔑 Vehicle Details':        '🔑 Detalles del Vehículo',
    'Year':                      'Año',
    'Make':                      'Marca',
    'Model':                     'Modelo',
    'Mileage':                   'Millaje',
    'Price':                     'Precio',
    'Engine / Trim':             'Motor / Versión',
    'Who is this post aimed at?': '¿A quién va dirigido este post?',
    'Age Range':                 'Rango de Edad',
    'Key Demographic':           'Demografía Clave',
    'All ages':                  'Todas las edades',
    'Content Style & Call to Action': 'Estilo de Contenido y Llamada a la Acción',
    '🎨 Content Style & Call to Action': '🎨 Estilo de Contenido y Llamada a la Acción',
    'Preferred Call to Action':  'Llamada a la Acción Preferida',
    'Language & Media':          'Idioma y Medios',
    '🌐 Language & Media':       '🌐 Idioma y Medios',
    'Upload Image / Video Frame':'Subir Imagen / Fotograma de Video',
    'Click or drop image here':  'Haz clic o suelta la imagen aquí',
    'JPG, PNG, WEBP · Max 10MB':'JPG, PNG, WEBP · Máx 10MB',
    'Generate Post →':           'Generar Post →',
    'Export & Share':            'Exportar y Compartir',
    'Generated Caption':         'Pie de Foto Generado',
    '📋 Copy Caption':           '📋 Copiar Pie de Foto',
    '⬇️ Download Mockup (PNG)':  '⬇️ Descargar Maqueta (PNG)',
    '📘 Share to Facebook':      '📘 Compartir en Facebook',
    '🎵 Share to TikTok':        '🎵 Compartir en TikTok',
    '← Edit Post':               '← Editar Post',
    '⚡ Post Builder':            '⚡ Constructor de Posts',
    'Visual mockup + caption':   'Maqueta visual + pie de foto',
    '🧠 Content Assistant':       '🧠 Asistente de Contenido',
    'Scripts · Articles · Emails': 'Guiones · Artículos · Emails',
    'Fill in the details below — caption generated in brand voice with the right tone for your audience.':
      'Completa los detalles a continuación — pie de foto generado en voz de marca con el tono adecuado para tu audiencia.',
    '📋 Post Setup':             '📋 Configuración del Post',
    '🚗 Content Topic':          '🚗 Tema del Contenido',
    '🎯 Target Audience':        '🎯 Audiencia Objetivo',

    // ── style-guide.html — sidebar & section labels ─────────────────────────
    'Voice & Tone':              'Voz y Tono',
    'Tone Matrix':               'Matriz de Tono',
    "Writing Do's & Don'ts":     'Qué Escribir y Qué Evitar',
    'Bilingual Messaging Standards': 'Estándares de Mensajería Bilingüe',
    'Approved Lexicon':          'Léxico Aprobado',
    'Headline Formulas':         'Fórmulas de Titulares',
    'Ready-to-Use Copy Templates': 'Plantillas de Copia Listas para Usar',
    'Voice Pillars':             'Pilares de Voz',
    'Tone adapts to context while voice stays consistent.':
      'El tono se adapta al contexto mientras la voz permanece consistente.',
    // Voice pillar cards
    'Honest':                    'Honesto',
    'Straightforward and transparent. We never oversell or use vague language to avoid uncomfortable truths. Price is price. Deal is deal.':
      'Directo y transparente. Nunca exageramos ni usamos lenguaje vago para evitar verdades incómodas. El precio es el precio. El trato es el trato.',
    'Welcoming':                 'Acogedor',
    'Warm and inclusive without being overly casual. We speak to everyone — English and Spanish, good credit and bad — with equal respect.':
      'Cálido e inclusivo sin ser demasiado informal. Hablamos con todos — inglés y español, buen crédito y mal crédito — con igual respeto.',
    'We help customers feel confident in their purchase. We educate, not confuse. We simplify the financing process, making it feel achievable.':
      'Ayudamos a los clientes a sentirse seguros en su compra. Educamos, no confundimos. Simplificamos el proceso de financiamiento, haciéndolo alcanzable.',
    'We reference real places — Lake Worth, West Palm Beach, Palm Beach County. We are neighbors first, salespeople second.':
      'Hacemos referencia a lugares reales — Lake Worth, West Palm Beach, Condado de Palm Beach. Somos vecinos primero, vendedores después.',
    'We get to the point. No fluff, no jargon, no dealer-speak. Short sentences, clear benefits. Active voice always.':
      'Vamos al grano. Sin relleno, sin jerga, sin lenguaje de vendedor. Frases cortas, beneficios claros. Voz activa siempre.',
    'We know cars, mechanics, financing, and paint. We speak with authority but never condescendingly. We\'re the knowledgeable neighbor — not the arrogant salesman.':
      'Conocemos los autos, la mecánica, el financiamiento y la pintura. Hablamos con autoridad pero nunca condescendientemente. Somos el vecino conocedor — no el vendedor arrogante.',
    // Tone matrix table headers
    'Channel / Context':         'Canal / Contexto',
    'Tone Attributes':           'Atributos de Tono',
    'Example':                   'Ejemplo',
    // Tone matrix rows
    '🌐 Website Hero':           '🌐 Héroe del Sitio Web',
    'Confident · Bold · Brief':  'Seguro · Audaz · Breve',
    '💬 WhatsApp Chat':          '💬 Chat de WhatsApp',
    'Friendly · Fast · Personal':'Amigable · Rápido · Personal',
    '📸 Instagram':              '📸 Instagram',
    'Visual-first · Energetic · Proud': 'Visual primero · Energético · Orgulloso',
    '📘 Facebook':               '📘 Facebook',
    'Community · Informative · Warm': 'Comunidad · Informativo · Cálido',
    '📋 Financing Page':         '📋 Página de Financiamiento',
    'Reassuring · Clear · Empowering': 'Tranquilizador · Claro · Empoderador',
    '📞 Phone / In-Person':      '📞 Teléfono / En Persona',
    'Conversational · Patient · Bilingual': 'Conversacional · Paciente · Bilingüe',
    '⭐ Review Responses':       '⭐ Respuestas a Reseñas',
    'Grateful · Personal · Specific': 'Agradecido · Personal · Específico',
    '📄 Legal / Terms':          '📄 Legal / Términos',
    'Formal · Precise · Compliant': 'Formal · Preciso · Conforme',
    'Standard legal language. No personality injected. Always reviewed by legal before publishing.':
      'Lenguaje legal estándar. Sin personalidad inyectada. Siempre revisado por legal antes de publicar.',
    // Do's and Don'ts
    '✓ DO Say':                  '✓ SÍ DECIR',
    '✗ DON\'T Say':              '✗ NO DECIR',
    '✓ "Quality pre-owned vehicles"':  '✓ "Vehículos seminuevos de calidad"',
    '✓ "No-interest financing"':       '✓ "Financiamiento sin interés"',
    '✓ "All credit welcome"':          '✓ "Todo crédito bienvenido"',
    '✓ "Bilingual service — EN & ES"': '✓ "Servicio bilingüe — EN y ES"',
    '✓ "Transparent pricing"':         '✓ "Precios transparentes"',
    '✓ "Trusted neighbors in Lake Worth"': '✓ "Vecinos de confianza en Lake Worth"',
    '✓ "Test drive on the highway"':   '✓ "Prueba de manejo en carretera"',
    '✓ "No pressure, no hidden fees"': '✓ "Sin presión, sin cargos ocultos"',
    '✓ "Serving all of Palm Beach County"': '✓ "Sirviendo a todo el Condado de Palm Beach"',
    '✗ "Used cars" (implies inferior quality)': '✗ "Autos usados" (implica calidad inferior)',
    '✗ "Zero percent APR" (use "no-interest")': '✗ "APR de cero por ciento" (usar "sin interés")',
    '✗ "Bad credit OK" alone (use "All credit welcome")': '✗ "Mal crédito OK" solo (usar "Todo crédito bienvenido")',
    '✗ Exclamation points on every line (dilutes impact)': '✗ Signos de exclamación en cada línea (diluye el impacto)',
    '✗ ALL CAPS in body copy (headings only)': '✗ TODO EN MAYÚSCULAS en el cuerpo del texto (solo encabezados)',
    '✗ "Best price guaranteed" (unverifiable claims)': '✗ "Mejor precio garantizado" (afirmaciones no verificables)',
    '✗ Emojis in formal documents': '✗ Emojis en documentos formales',
    '✗ Passive voice: "The car can be delivered…" → "We deliver"': '✗ Voz pasiva: "El auto puede ser entregado…" → "Entregamos"',
    '✗ Industry jargon: "VIN," "window sticker" without explanation': '✗ Jerga del sector: "VIN," "sticker del auto" sin explicación',
    // Bilingual Messaging Standards
    'English First, Spanish Equal':  'Inglés Primero, Español Igual',
    'Default to English for primary labels. However, Spanish is never an afterthought — every key message that appears in English must have a full, natural Spanish translation. Do not use machine-translated text without human review.':
      'El inglés es el idioma predeterminado para etiquetas principales. Sin embargo, el español nunca es una ocurrencia tardía — cada mensaje clave que aparece en inglés debe tener una traducción española completa y natural. No usar texto traducido por máquina sin revisión humana.',
    'Natural Spanish, Not Literal':  'Español Natural, No Literal',
    'Spanish copy should feel natural to a Miami/South Florida Spanish speaker. Avoid overly formal Spanish (e.g., "usted" in casual contexts). Use "tú" in conversational copy unless the context is legal or formal.':
      'La copia en español debe sentirse natural para un hispanohablante de Miami/Sur de Florida. Evitar el español demasiado formal (ej., "usted" en contextos informales). Usar "tú" en copia conversacional a menos que el contexto sea legal o formal.',
    'Parity of Message, Freedom of Phrasing': 'Paridad de Mensaje, Libertad de Fraseo',
    'Spanish text should convey the same meaning, not be word-for-word literal. Adapt idioms and expressions so they resonate culturally. "Like new" = "como nuevo" ✓, not "como nuevo condición" ✗.':
      'El texto en español debe transmitir el mismo significado, no ser una traducción literal palabra por palabra. Adaptar modismos y expresiones para que resuenen culturalmente. "Like new" = "como nuevo" ✓, no "como nuevo condición" ✗.',
    'Headline Bilingualism':         'Bilingüismo en Titulares',
    'Never Switch Mid-Sentence':     'Nunca Cambiar a Mitad de Frase',
    'Spanglish is never used in official brand copy. Keep each sentence in one language. Toggle/switch UI elements handle language switching — not in-line code-switching.':
      'El Spanglish nunca se usa en la copia oficial de la marca. Mantener cada frase en un solo idioma. Los elementos de interfaz de cambio de idioma manejan el cambio de lengua — no en el cuerpo del texto.',
    // Approved Lexicon table headers
    '✓ Use This':                '✓ Usar Esto',
    '✗ Not This':                '✗ No Esto',
    'Reason':                    'Razón',
    // Lexicon rows
    'Pre-owned vehicle':         'Vehículo seminuevo',
    'Used car':                  'Auto usado',
    'Implies quality and care; avoids negative "used" connotation': 'Implica calidad y cuidado; evita la connotación negativa de "usado"',
    'No-interest financing':     'Financiamiento sin interés',
    'Zero % APR':                'APR 0%',
    'More relatable and clear to non-financial audience': 'Más comprensible y claro para audiencias no financieras',
    'All credit welcome':        'Todo crédito bienvenido',
    'Bad credit OK':             'Mal crédito OK',
    '"Welcome" is positive and inclusive; "bad credit" stigmatizes': '"Bienvenido" es positivo e inclusivo; "mal crédito" estigmatiza',
    'Bilingual team':            'Equipo bilingüe',
    'We speak Spanish':          'Hablamos español',
    '"Bilingual team" implies cultural competency, not just language': '"Equipo bilingüe" implica competencia cultural, no solo idioma',
    'Transparent pricing':       'Precios transparentes',
    'No hidden fees':            'Sin cargos ocultos',
    'Positive framing reinforces honesty vs. negative promise': 'El encuadre positivo refuerza la honestidad frente a una promesa negativa',
    'Full-service auto repair':  'Servicio completo de reparación automotriz',
    'Mechanic shop':             'Taller mecánico',
    'Professional and comprehensive; avoids downmarket feel': 'Profesional y completo; evita una imagen de baja gama',
    'Paint & body shop':         'Taller de pintura y carrocería',
    'Body work':                 'Trabajo de carrocería',
    'More specific and professional-sounding': 'Más específico y de sonido profesional',
    'Independent dealership':    'Concesionario independiente',
    'Used car lot':              'Lote de autos usados',
    '"Lot" implies low-end; "independent dealership" signals legitimacy': '"Lote" implica baja gama; "concesionario independiente" señala legitimidad',
    'Peralta Car Sale / PCS':    'Peralta Car Sale / PCS',
    "Peralta's / The Dealer":    'Peralta\'s / El Dealer',
    'Always use full brand name or approved abbreviation PCS': 'Usar siempre el nombre completo de la marca o la abreviatura aprobada PCS',
    'Our address is in the City of Lake Worth (distinct from Lake Worth Beach)': 'Nuestra dirección está en la Ciudad de Lake Worth (distinta de Lake Worth Beach)',
    // Headline Formulas section
    'Formula 01 — Hero Bilingual':    'Fórmula 01 — Héroe Bilingüe',
    'Formula 02 — Benefit + Qualifier': 'Fórmula 02 — Beneficio + Calificador',
    'Formula 03 — Community Statement': 'Fórmula 03 — Declaración Comunitaria',
    'Formula 04 — CTA Driven':          'Fórmula 04 — Orientado a CTA',
    'Formula 05 — Service Statement':   'Fórmula 05 — Declaración de Servicio',
    'Quality Pre-Owned Vehicles. Honest Prices. All Credit Welcome.':
      'Vehículos Seminuevos de Calidad. Precios Honestos. Todos los Créditos Bienvenidos.',
    "Lake Worth's Trusted Bilingual Car Dealer — Honest, Personal, Community-Proud.":
      'El Concesionario Bilingüe de Confianza de Lake Worth — Honesto, Personal, Orgulloso de la Comunidad.',
    'Find Your Next Car at Peralta Car Sale. Browse Inventory or Get Pre-Approved Today.':
      'Encuentra Tu Próximo Auto en Peralta Car Sale. Explora el Inventario u Obtén Preaprobación Hoy.',
    'Sales. Financing. Repair. Paint. One Trusted Address in Lake Worth.':
      'Ventas. Financiamiento. Reparación. Pintura. Una Sola Dirección de Confianza en Lake Worth.',
    // Copy Templates section
    'Vehicle Listing Description': 'Descripción de Listado de Vehículo',
    'WhatsApp First Response':     'Primera Respuesta por WhatsApp',
    'Review Response Template':    'Plantilla de Respuesta a Reseña',
    'Spanish WhatsApp Response':   'Respuesta de WhatsApp en Español',
    // ── brand-kit.html ─────────────────────────────────────────────────────
    // Page title & intro
    'Visual Identity System': 'Sistema de Identidad Visual',
    'The complete collection of colors, type, logos, and UI components that make Peralta Car Sale look and feel consistent everywhere.':
      'La colección completa de colores, tipografía, logos y componentes de UI que hacen que Peralta Car Sale se vea y sienta consistente en todos lados.',
    // Sidebar
    'Visual Identity':        'Identidad Visual',
    'Color Palette':          'Paleta de Colores',
    'Accessibility':          'Accesibilidad',
    'Typography':             'Tipografía',
    'Design Tokens':          'Tokens de Diseño',
    'Spacing Scale':          'Escala de Espaciado',
    'Border Radius':          'Radio de Borde',
    'Components':             'Componentes',
    'Logo System':            'Sistema de Logo',
    'Buttons':                'Botones',
    'Form Inputs':            'Campos de Formulario',
    'Badges & Tags':          'Insignias y Etiquetas',
    'Colour Palette':         'Paleta de Colores',
    // Color section
    'Primary Color Palette':  'Paleta de Colores Principal',
    'Click any swatch to copy the hex code to your clipboard.':
      'Haz clic en cualquier muestra para copiar el código hexadecimal al portapapeles.',
    'Secondary & Semantic Colors': 'Colores Secundarios y Semánticos',
    // Swatch roles
    'Primary Accent · CTAs · Prices': 'Acento Principal · CTAs · Precios',
    'Hover State · Accents':         'Estado Hover · Acentos',
    'Page Background':               'Fondo de Página',
    'Card Background · Header':      'Fondo de Tarjeta · Encabezado',
    'Gold Light':                    'Oro Claro',
    'WhatsApp Green':                'Verde de WhatsApp',
    'Alert Red':                     'Rojo de Alerta',
    'Star / Review':                 'Estrella / Reseña',
    // Accessibility section
    'Accessibility & Contrast':      'Accesibilidad y Contraste',
    'Foreground':                    'Primer Plano',
    'Background':                    'Fondo',
    'Ratio':                         'Relación',
    'WCAG Level':                    'Nivel WCAG',
    'Preview':                       'Vista Previa',
    'Sample Text':                   'Texto de Muestra',
    // Typography section
    'Typography System':             'Sistema Tipográfico',
    'Primary Typeface':              'Tipografía Principal',
    'Body Typeface':                 'Tipografía de Cuerpo',
    'Weights: 400 · 600 · 700 · 900': 'Pesos: 400 · 600 · 700 · 900',
    'Weights: 400 · 500 · 600':      'Pesos: 400 · 500 · 600',
    'Used for: Headings, nav, labels, CTAs, brand name':
      'Usado para: Encabezados, navegación, etiquetas, CTAs, nombre de marca',
    'Used for: Body copy, paragraphs, descriptions, form inputs':
      'Usado para: Cuerpo de texto, párrafos, descripciones, campos de formulario',
    'Level':                         'Nivel',
    'Font':                          'Fuente',
    'Size':                          'Tamaño',
    'Weight':                        'Peso',
    'Section Label':                 'Etiqueta de Sección',
    'Your Car Is Here.':             'Tu Auto Está Aquí.',
    'Featured Vehicles':             'Vehículos Destacados',
    'Quality pre-owned vehicles at honest prices.':
      'Vehículos seminuevos de calidad a precios honestos.',
    'Lake Worth, FL 33460 · Mon–Sat 10am–6pm':
      'Lake Worth, FL 33460 · Lun–Sáb 10am–6pm',
    // Spacing section
    'Spacing Scale':                 'Escala de Espaciado',
    'PCS uses an 8pt base spacing system. All spacing values are multiples of 4px.':
      'PCS usa un sistema de espaciado base de 8pt. Todos los valores de espaciado son múltiplos de 4px.',
    // Border radius section
    'Border Radius Tokens':          'Tokens de Radio de Borde',
    '6px — Buttons, Tags':           '6px — Botones, Etiquetas',
    '10px — Cards, Forms':           '10px — Tarjetas, Formularios',
    '20px — Badges, Pills':          '20px — Insignias, Píldoras',
    // Logo system section
    '✓ Correct Usage':               '✓ Uso Correcto',
    'Primary Logo Mark':             'Marca de Logo Principal',
    'Use full logo on all public-facing materials.':
      'Usar el logo completo en todos los materiales públicos.',
    'Background: Black or Charcoal preferred.':
      'Fondo: Negro o Carbón preferido.',
    'Minimum Sizes':                 'Tamaños Mínimos',
    'Clear Space':                   'Espacio Libre',
    'Maintain clear space equal to the height of the "P" in PERALTA on all sides':
      'Mantener espacio libre igual a la altura de la "P" en PERALTA en todos los lados',
    'Approved Backgrounds':          'Fondos Aprobados',
    'Logo Misuse — Never Do These':  'Mal Uso del Logo — Nunca Hagas Esto',
    '✗ Change logo color':           '✗ Cambiar el color del logo',
    '✗ Distort or skew':             '✗ Distorsionar o inclinar',
    '✗ Apply gradients':             '✗ Aplicar degradados',
    '✗ Place on busy backgrounds':   '✗ Poner sobre fondos recargados',
    '✗ Use below minimum size':      '✗ Usar por debajo del tamaño mínimo',
    '✗ Rearrange / reformat wordmark': '✗ Reorganizar / reformatear el wordmark',
    // Button system
    'Button System':                 'Sistema de Botones',
    '🚗 Browse Inventory':           '🚗 Ver Inventario',
    '💳 Get Pre-Approved':           '💳 Obtener Preaprobación',
    '📍 Contact Us':                 '📍 Contáctanos',
    'Primary CTA. Used for main actions — Browse, Apply, Book.':
      'CTA Principal. Usado para acciones principales — Explorar, Aplicar, Reservar.',
    'Secondary CTA. Paired with primary. Financing, Trade-In.':
      'CTA Secundario. Emparejado con el principal. Financiamiento, Intercambio.',
    'Tertiary. Neutral actions — directions, hours, back links.':
      'Terciario. Acciones neutras — direcciones, horarios, enlaces de regreso.',
    'WhatsApp only. Never use for other actions.':
      'Solo WhatsApp. Nunca usar para otras acciones.',
    // Form inputs section
    'Form Inputs':                   'Campos de Formulario',
    'First Name':                    'Nombre',
    'Phone Number':                  'Número de Teléfono',
    'Email Address':                 'Correo Electrónico',
    'Budget Range':                  'Rango de Presupuesto',
    'Enter your name':               'Ingresa tu nombre',
    'Focus state:':                  'Estado de foco:',
    // Badges section
    'Badges & Status Tags':          'Insignias y Etiquetas de Estado',
    '⭐ 5-Star Rated':               '⭐ Calificación 5 Estrellas',
    '✓ Great Deal':                  '✓ Gran Oferta',
    '✓ Like New':                    '✓ Como Nuevo',
    '💳 Financing OK':               '💳 Financiamiento OK',
    '💬 Bilingual':                  '💬 Bilingüe',
    '🔧 Full Service':               '🔧 Servicio Completo',
    'By Appt':                       'Con Cita',
    '$0 Interest':                   '$0 Interés',
    // Misc brand kit
    'Colour Palette':                'Paleta de Colores',
    'Logo Guidelines':               'Directrices del Logo',
    'Design System':                 'Sistema de Diseño',
    'Spacing & Layout':              'Espaciado y Diseño',
    'Button Styles':                 'Estilos de Botón',
    'Icon Set':                      'Conjunto de Íconos',
    'Dark Background':               'Fondo Oscuro',
    'Light Background':              'Fondo Claro',
    'Gradient Usage':                'Uso de Degradados',
    'Background Usage':              'Uso de Fondos',
    // footer shared
    '© 2026 Peralta Car Sale · 421 S H St, Lake Worth, FL 33460':
      '© 2026 Peralta Car Sale · 421 S H St, Lake Worth, FL 33460',
    'Mon–Sat 10am–6pm':            'Lun–Sáb 10am–6pm',
  };



  // ── Original values cache (for toggling back to English) ──────────────────
  const origCache = new Map(); // el → original text
  let patchedNodes = [];

  // ── TEXT-NODE WALKER TRANSLATOR ───────────────────────────────────────────
  function translateTextNodes(targetLang) {
    if (targetLang === 'en') {
      // Revert: restore all cached originals
      patchedNodes.forEach(node => {
        const orig = origCache.get(node);
        if (orig !== undefined) node.textContent = orig;
      });
      // Clear both caches so the next ES cycle recaches from fresh English DOM
      patchedNodes = [];
      origCache.clear();
      return;
    }

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          // Skip script, style, noscript, lang-btn itself
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName;
          if (['SCRIPT','STYLE','NOSCRIPT','TEXTAREA'].includes(tag)) return NodeFilter.FILTER_REJECT;
          if (parent.id === 'pcs-lang-btn') return NodeFilter.FILTER_REJECT;
          if (!node.textContent.trim()) return NodeFilter.FILTER_SKIP;
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    let node;
    while ((node = walker.nextNode())) {
      const raw = node.textContent;
      const trimmed = raw.trim();
      if (!trimmed || trimmed.length < 2) continue;

      // Exact match on trimmed
      if (PHRASES[trimmed]) {
        if (!origCache.has(node)) origCache.set(node, raw);
        node.textContent = raw.replace(trimmed, PHRASES[trimmed]);
        if (!patchedNodes.includes(node)) patchedNodes.push(node);
        continue;
      }

      // Partial phrase match — replace longest matching phrase
      let replaced = false;
      const sortedKeys = Object.keys(PHRASES).sort((a, b) => b.length - a.length);
      for (const key of sortedKeys) {
        if (raw.includes(key)) {
          const newText = raw.split(key).join(PHRASES[key]);
          if (newText !== raw) {
            if (!origCache.has(node)) origCache.set(node, raw);
            node.textContent = newText;
            if (!patchedNodes.includes(node)) patchedNodes.push(node);
            replaced = true;
            break;
          }
        }
      }
    }
  }

  // ── data-i18n support (for tool pages) ────────────────────────────────────
  function applyDataI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = PHRASES[key]; // (can also define key-based lookups here)
      if (!val) return;
      if (lang === 'es') {
        if (!origCache.has(el)) origCache.set(el, el.textContent);
        if (el.tagName === 'OPTION') el.textContent = val;
        else if (el.childElementCount === 0) el.textContent = val;
      } else {
        const orig = origCache.get(el);
        if (orig !== undefined) el.textContent = orig;
      }
    });
    // placeholder attributes
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (lang === 'es' && PHRASES[key]) {
        if (!origCache.has(el)) origCache.set(el, el.placeholder || '');
        el.placeholder = PHRASES[key];
      } else {
        const orig = origCache.get(el);
        if (orig !== undefined) el.placeholder = orig;
      }
    });
  }

  // ── NAV LINKS (href-matched) ───────────────────────────────────────────────
  function applyNav() {
    document.querySelectorAll('.top-links a, .sb-link').forEach(a => {
      const href = (a.getAttribute('href') || '').replace(/^\.\.\//, '').replace(/^.*\//, '');
      const entry = Object.keys(NAV).find(k => href === k || href.endsWith(k));
      if (entry) {
        // Detect and preserve any leading arrow/prefix in the original HTML
        // e.g. "→ Brand Kit" should stay "→ Brand Kit" / "→ Kit de Marca"
        const currentText = a.textContent || '';
        const arrowMatch = currentText.match(/^(→\s*)/);
        // Store the original prefix on first encounter (before any translation)
        if (!a.dataset.navPrefix) {
          a.dataset.navPrefix = arrowMatch ? arrowMatch[1] : '';
        }
        const prefix = a.dataset.navPrefix;
        if (lang === 'es') {
          a.textContent = prefix + NAV[entry].es;
        } else {
          a.textContent = prefix + NAV[entry].en;
        }
      }
    });
  }


  // ── PAGE-ID & LOGO SPAN ───────────────────────────────────────────────────
  function applyPageId() {
    const el = document.querySelector('.page-id');
    if (!el) return;
    if (!origCache.has(el)) origCache.set(el, el.textContent.trim());
    const orig = origCache.get(el);
    if (lang === 'es' && PAGE_IDS[orig]) el.textContent = PAGE_IDS[orig].es;
    else el.textContent = orig;
  }

  function applyLogoSpan() {
    const span = document.querySelector('.top-bar-logo-text span');
    if (!span) return;
    if (!origCache.has(span)) origCache.set(span, span.textContent);
    span.textContent = lang === 'es' ? 'Suite de Marca' : origCache.get(span);
  }

  // ── MASTER APPLY ──────────────────────────────────────────────────────────
  function applyAll() {
    translateTextNodes(lang);
    applyDataI18n();
    applyNav();
    applyPageId();
    applyLogoSpan();
    updateToggleBtn();
    document.documentElement.lang = lang;
    localStorage.setItem('pcs_suite_lang', lang);
  }

  // ── TOGGLE ────────────────────────────────────────────────────────────────
  function toggleLang() {
    lang = lang === 'en' ? 'es' : 'en';
    applyAll();
  }

  function updateToggleBtn() {
    const btn = document.getElementById('pcs-lang-btn');
    if (!btn) return;
    if (lang === 'en') {
      btn.textContent = '🇲🇽 Español';
      btn.title = 'Cambiar a Español';
    } else {
      btn.textContent = '🇺🇸 English';
      btn.title = 'Switch to English';
    }
  }

  // ── INJECT TOGGLE BUTTON + CSS ────────────────────────────────────────────
  function injectToggle() {
    const style = document.createElement('style');
    style.textContent = `
      #pcs-lang-btn {
        padding: 7px 16px;
        background: rgba(200,169,81,.13);
        border: 1px solid rgba(200,169,81,.38);
        color: #C8A951;
        border-radius: 7px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        font-family: 'Montserrat', sans-serif;
        transition: background .2s, transform .15s;
        white-space: nowrap;
        flex-shrink: 0;
        letter-spacing: .4px;
        margin-right: 6px;
      }
      #pcs-lang-btn:hover {
        background: rgba(200,169,81,.25);
        transform: translateY(-1px);
      }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('button');
    btn.id = 'pcs-lang-btn';
    btn.onclick = toggleLang;
    updateToggleBtn();

    const nav = document.querySelector('.top-links');
    if (nav) nav.parentNode.insertBefore(btn, nav);
    else {
      const bar = document.querySelector('.top-bar');
      if (bar) bar.appendChild(btn);
    }
  }

  // ── INIT ──────────────────────────────────────────────────────────────────
  function init() {
    injectToggle();
    if (lang === 'es') applyAll();
    else updateToggleBtn(); // still wire button text
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Cross-tab sync
  window.addEventListener('storage', e => {
    if (e.key === 'pcs_suite_lang' && e.newValue) {
      lang = e.newValue;
      applyAll();
    }
  });

  // Expose for debugging
  window.pcsSuiteLang = {
    toggle: toggleLang,
    set: l => { lang = l; applyAll(); },
    currentLang: () => lang
  };
})();
