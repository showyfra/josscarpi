/**
 * jossCarpi - Dataset Central
 * Catálogo interactivo, Tipos de Acabados y Materiales, Proyectos Antes & Después, FAQ y Testimonios
 */

const JOSS_DATA = {
  // Categorías de filtro del catálogo
  catalogCategories: [
    { id: "all", name: "Todos los Proyectos" },
    { id: "moderno", name: "Moderno / Minimalista" },
    { id: "clasico", name: "Clásico / Contemporáneo" },
    { id: "industrial", name: "Industrial / Loft" },
    { id: "especiales", name: "Maderoterapia / Especiales" }
  ],

  // Elementos del catálogo con fotografía arquitectónica real de alta estética (estilo Pinterest)
  catalogItems: [
    {
      id: "cat-1",
      title: "Centro de Entretenimiento Flotante & Panel Alistonado",
      category: "tv",
      style: "moderno",
      categoryLabel: "Mueble TV / Panel",
      styleLabel: "Moderno Minimalista",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      materials: ["Chapa de Tzalam Natural", "MDF Laqueado Negro Mate", "Perfil LED Cálido 3000K", "Cierre Suave Blum"],
      description: "Panel arquitectónico de listones verticales con absorción acústica, mueble suspendido con apertura push-to-open y gestión oculta de cableado.",
      specs: "320 x 240 x 42 cm • Acabado Poliuretano Mate",
      configType: "tv",
      configStyle: "moderno"
    },
    {
      id: "cat-2",
      title: "Cocina Integral Gourmet en Nogal Americano & Cuarzo",
      category: "cocina",
      style: "clasico",
      categoryLabel: "Cocina Integral",
      styleLabel: "Clásico Contemporáneo",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85",
      materials: ["Nogal Americano Veteado", "Cubierta de Cuarzo Calacatta", "Jaladeras Perfil Gola Oculto", "Correderas Tandembox"],
      description: "Mobiliario ergonómico a medida con isla central, gavetas de extracción total amortiguadas e iluminación rasante bajo alacenas.",
      specs: "450 x 280 x 65 cm • Protección Hidrófuga",
      configType: "cocina",
      configStyle: "clasico"
    },
    {
      id: "cat-3",
      title: "Vestidor Walk-in Closet Boutique con Iluminación LED",
      category: "closet",
      style: "moderno",
      categoryLabel: "Clóset / Walk-in",
      styleLabel: "Moderno Minimalista",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
      materials: ["Melamina Roble Santana 18mm", "Cristal Templado Fumé", "Iluminación con Sensor de Presencia", "Organizador de Joyería"],
      description: "Vestidor modular de alta capacidad con zapateras inclinadas, módulos de colgado doble e isla central con gavetas de terciopelo.",
      specs: "380 x 320 x 60 cm • Herrajes Alemanes",
      configType: "closet",
      configStyle: "moderno"
    },
    {
      id: "cat-4",
      title: "Mesa de Comedor en Losa Maciza de Parota & Base Acero",
      category: "comedor",
      style: "industrial",
      categoryLabel: "Comedor / Mesa",
      styleLabel: "Industrial / Loft",
      image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=85",
      materials: ["Losa Única de Parota de 3 Pulgadas", "Estructura IPR Negro Electrostático", "Resina Cristalina", "Sellador Natural Rubio Monocoat"],
      description: "Tronco natural curado en horno con cantos vivos orgánicos (live-edge) y base metálica de alta resistencia estructural.",
      specs: "260 x 115 x 76 cm • 8 a 10 Comensales",
      configType: "comedor",
      configStyle: "industrial"
    },
    {
      id: "cat-5",
      title: "Vanitorio Flotante de Baño con Espejo Retroiluminado",
      category: "bano",
      style: "moderno",
      categoryLabel: "Mueble de Baño",
      styleLabel: "Moderno Minimalista",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85",
      materials: ["Madera Tratada Antimicótica", "Chapa de Encino Tintado", "Cubierta de Mármol Santo Tomás", "Cajones Salvasiifón"],
      description: "Mueble suspendido con sellado marino antihumedad, cajoneras dobles con maquinado interior para tuberías y zoclo invisible.",
      specs: "140 x 50 x 52 cm • Grado Marino Antihumedad",
      configType: "bano",
      configStyle: "moderno"
    },
    {
      id: "cat-6",
      title: "Puertas Monumentales de Piso a Techo & Escalera Volada",
      category: "puertas",
      style: "moderno",
      categoryLabel: "Puertas / Escaleras",
      styleLabel: "Moderno Minimalista",
      image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=85",
      materials: ["Madera Maciza de Encino Americano", "Pivote Oculto FritsJurgens", "Huellas Voladas Macizas", "Alma de Acero Estabilizador"],
      description: "Puertas pivotantes a ras de muro sin molduras visibles y peldaños de escalera suspendidos con veta continua.",
      specs: "Fabricación Milimétrica sobre Medida de Obra",
      configType: "puertas",
      configStyle: "moderno"
    },
    {
      id: "cat-7",
      title: "Mostrador de Recepción Escultural & Celosía en Madera",
      category: "comercial",
      style: "industrial",
      categoryLabel: "Proyecto Comercial",
      styleLabel: "Industrial / Loft",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85",
      materials: ["Laminado de Alta Presión Texturizado", "Estructura Tubular Negra", "Zoclo de Latón Cepillado", "Conectividad Integrada"],
      description: "Mostrador curvo y muro celosía de atención para cafeterías, boutiques y recepciones corporativas con iluminación perimetral.",
      specs: "300 x 110 x 85 cm • Alto Tráfico Comercial",
      configType: "comercial",
      configStyle: "industrial"
    },
    {
      id: "cat-8",
      title: "Mobiliario & Accesorios Anatómicos en Madera Curada",
      category: "especiales",
      style: "especiales",
      categoryLabel: "Maderoterapia / Especiales",
      styleLabel: "Maderoterapia / Especiales",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85",
      materials: ["Madera de Cedro y Haya", "Torneado Anatómico de Precisión", "Aceites Orgánicos Grado Médico", "Acabado Hipoalergénico Sedoso"],
      description: "Mobiliario ergonómico y elementos terapéuticos para spas, centros de estética y bienestar con curvaturas fisiológicas y pulido al espejo.",
      specs: "Set Integral o Piezas Individuales a Medida",
      configType: "otro",
      configStyle: "nordico"
    }
  ],

  // =========================================================================
  // Nuevo Módulo: Tipos de Acabados y Materiales
  // =========================================================================
  finishesCategories: [
    { id: "all", name: "Todos los Materiales" },
    { id: "maderas", name: "Maderas Macizas" },
    { id: "melaminas", name: "Melaminas Premium" },
    { id: "laqueados", name: "Laqueados Automotrices" },
    { id: "piedras", name: "Cubiertas de Piedra / Cuarzo" }
  ],

  finishesItems: [
    // 1. Maderas Macizas
    {
      id: "mat-1",
      category: "maderas",
      categoryLabel: "Madera Maciza Noble",
      title: "Parota Natural (Guanacaste)",
      image: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Veta llamativa y ondulada de contrastes marrón dorado y miel. Gran ligereza y estabilidad dimensional contra deformaciones.",
      textureHighlight: "Poro medio con textura sedosa al tacto y cantos vivos orgánicos (live-edge).",
      recommendedUse: "Mesas de comedor imponentes, cubiertas de barras, cabeceras y frentes de credenzas."
    },
    {
      id: "mat-2",
      category: "maderas",
      categoryLabel: "Madera Maciza Noble",
      title: "Tzalam del Sureste",
      image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Conocido como el nogal del Caribe. Tonos rojizos castaños profundos con reflejos dorados y una densidad de dureza extrema.",
      textureHighlight: "Veta elegante y compacta con tacto cálido y resistencia natural a insectos y humedad.",
      recommendedUse: "Muros alistonados de TV, puertas principales pivotantes y centros multimedia de lujo."
    },
    {
      id: "mat-3",
      category: "maderas",
      categoryLabel: "Madera Maciza Noble",
      title: "Encino Blanco Americano",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Tonalidad arena clara y líneas rectas muy limpias. Ideal para proyectos de estética nórdica, japandi y minimalista cálido.",
      textureHighlight: "Textura porosa refinada que absorbe tintes con gran uniformidad (natural, grisáceo o ahumado).",
      recommendedUse: "Muebles de recámara, vanitorios flotantes, escaleras voladas y estanterías abiertas."
    },
    {
      id: "mat-4",
      category: "maderas",
      categoryLabel: "Madera Maciza Noble",
      title: "Nogal Americano (Walnut)",
      image: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "El rey de la ebanistería contemporánea. Tonos café chocolate oscuro y vetas fluidas que transmiten lujo sobrio y calidez atemporal.",
      textureHighlight: "Superficie ultrasuave con lustre satinado natural sin necesidad de tintes artificiales.",
      recommendedUse: "Cocinas integrales de alta gama, paneles ejecutivos y comedores de autor."
    },

    // 2. Melaminas Premium
    {
      id: "mat-5",
      category: "melaminas",
      categoryLabel: "Melamina de Alto Tráfico",
      title: "Roble Santana (Poro Sincronizado)",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Tecnología de poro sincronizado donde el relieve táctil coincide exactamente con el dibujo visual de la veta de roble.",
      textureHighlight: "Acabado mate antirreflejos con protección antimicrobiana y cantos rígidos de PVC/PUR sellados a presión.",
      recommendedUse: "Vestidores, interiores de clósets de gran capacidad, escritorios y archiveros."
    },
    {
      id: "mat-6",
      category: "melaminas",
      categoryLabel: "Melamina de Alto Tráfico",
      title: "Textil Gris Grafito & Carbón",
      image: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Textura tejida con tacto tipo lino europeo que eleva la sensación visual en interiores de armarios y gavetas.",
      textureHighlight: "Alta resistencia a fricción y rayaduras de ganchos de ropa, cajas o joyería.",
      recommendedUse: "Interiores de cajoneras de boutique, fondos de repisas y muebles de oficina."
    },

    // 3. Laqueados Automotrices
    {
      id: "mat-7",
      category: "laqueados",
      categoryLabel: "Laca Poliuretánica",
      title: "Negro Grafito Mate Soft-Touch",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Laca automotriz de poliuretano catalizado aplicada en cabina con acabado sedoso antirreflejo y sellado hermético.",
      textureHighlight: "Tacto sedoso tipo gamuza, libre de poros y cantos invisibles gracias al maquinado 45°.",
      recommendedUse: "Frentes de cocinas minimalistas sin tiradores, marcos de TV y módulos flotantes."
    },
    {
      id: "mat-8",
      category: "laqueados",
      categoryLabel: "Laca Poliuretánica",
      title: "Blanco Cálido Satinado / Carta RAL",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Acabado impoluto no amarilleante con filtro UV para mantener el tono exacto frente a la luz natural.",
      textureHighlight: "Brillo satinado elegante al 15% o igualación al código de color exacto de tu proyecto.",
      recommendedUse: "Cocinas de concepto abierto, puertas Shaker contemporáneas y libreros empotrados."
    },

    // 4. Cubiertas de Piedra / Cuarzo
    {
      id: "mat-9",
      category: "piedras",
      categoryLabel: "Piedra Tecnológica & Natural",
      title: "Cuarzo Blanco Calacatta Veteado",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Composición 93% cuarzo natural no poroso resistente a manchas de vino, café, aceites y rayaduras de cuchillos.",
      textureHighlight: "Vetas grises y doradas fluidas tipo mármol italiano con superficie pulida ultra higiénica.",
      recommendedUse: "Islas de cocina gourmet, cubiertas de vanitorios de baño y mesas auxiliares."
    },
    {
      id: "mat-10",
      category: "piedras",
      categoryLabel: "Piedra Tecnológica & Natural",
      title: "Granito San Gabriel Cepillado",
      image: "https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?auto=format&fit=crop&w=800&q=85",
      tactileDesc: "Piedra natural de granito negro profundo tratada con textura 'leather' o piel de durazno que resalta el grano mineral.",
      textureHighlight: "Terminación mate antihuellas con máxima tolerancia al calor directo de ollas y sartenes.",
      recommendedUse: "Barras de asador, cubiertas de cocina de alto uso y recepciones corporativas."
    }
  ],

  // Proyectos interactivos para el Split Slider de "Antes y Después"
  beforeAfterProjects: [
    {
      id: "ba-1",
      title: "Centro Multimedia TV & Muro Alistonado",
      room: "Sala Principal en Condominio Residencial",
      beforeImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=70",
      afterImg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      beforeLabel: "Espacio en obra gris con cables expuestos",
      afterLabel: "Muro acústico de Tzalam con mueble flotante e iluminación cálida",
      wood: "Tzalam & Roble Ahumado",
      timeframe: "14 días de fabricación e instalación"
    },
    {
      id: "ba-2",
      title: "Cocina de Autor con Isla Central",
      room: "Residencia Contemporánea",
      beforeImg: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1200&q=70",
      afterImg: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85",
      beforeLabel: "Espacio sin muebles ni almacenamiento funcional",
      afterLabel: "Cocina integral en Nogal Americano con cubierta de cuarzo y herrajes Blum",
      wood: "Nogal & Cuarzo Calacatta",
      timeframe: "21 días de proyecto total"
    },
    {
      id: "ba-3",
      title: "Walk-in Closet Suite Principal",
      room: "Recámara Máster",
      beforeImg: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=70",
      afterImg: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
      beforeLabel: "Habitación vacía sin orden funcional",
      afterLabel: "Vestidor boutique a la medida con isla y luz indirecta",
      wood: "Roble Santana & Cristal Fumé",
      timeframe: "12 días hábiles"
    }
  ],

  // 4 Pasos del Proceso de Trabajo Transparente
  processSteps: [
    {
      step: "01",
      title: "Consulta y Cotización Inicial Online",
      badge: "Inmediato",
      description: "Utiliza nuestro configurador interactivo o escríbenos a WhatsApp. Recibe un presupuesto preliminar y asesoría de maderas en menos de 24 horas."
    },
    {
      step: "02",
      title: "Visita Técnica y Levantamiento Láser",
      badge: "En tu domicilio",
      description: "Un maestro carpintero y diseñador visita tu espacio con muestrario físico de maderas, catálogos de melaminas y medidor láser de alta precisión."
    },
    {
      step: "03",
      title: "Render 3D y Aprobación de Acabados",
      badge: "Visualiza tu mueble",
      description: "Te presentamos el render tridimensional exacto a escala con distribución interior, tipo de jaladeras e iluminación para tu visto bueno antes de cortar."
    },
    {
      step: "04",
      title: "Fabricación, Flete e Instalación Limpia",
      badge: "Garantía total",
      description: "Fabricamos en nuestro taller con maquinaria de precisión milimétrica. Transportamos e instalamos en tu hogar cuidando cada detalle y dejando todo impecable."
    }
  ],

  // Preguntas Frecuentes (FAQ)
  faqs: [
    {
      question: "¿La visita técnica para toma de medidas tiene algún costo?",
      answer: "En toda el área metropolitana de la CDMX y Estado de México, la visita técnica es **completamente sin costo y sin compromiso** al aceptar el presupuesto preliminar del configurador. Llevamos muestras reales de parota, tzalam, encino y melaminas para que sientas la textura en tu propio espacio."
    },
    {
      question: "¿Cuáles son las condiciones de pago y anticipo?",
      answer: "Trabajamos con un esquema transparente: **60% de anticipo** para la compra de materiales nobles, herrajes de importación e inicio de fabricación en taller, **30% a la presentación de avances/previo a entrega**, y el **10% restante a la completa satisfacción** una vez instalado y probado el mueble en tu hogar."
    },
    {
      question: "¿Qué garantía ofrecen en sus muebles y carpintería?",
      answer: "Ofrecemos **2 años de garantía directa** sobre mano de obra, ensambles y estabilidad estructural de maderas contra torceduras o desajustes. Además, los herrajes europeos (marcas líderes como Blum, Hettich o Hafele) cuentan con garantía de por vida en mecanismos de cierre suave."
    },
    {
      question: "¿Hacen entregas e instalaciones fuera de la Ciudad de México?",
      answer: "¡Sí! Realizamos proyectos foráneos residenciales y comerciales en todo el país (Querétaro, Cuernavaca, Puebla, Guadalajara, Monterrey, Cancún, etc.) con embalaje de alta protección en huacales de madera y cuadrilla de instalación propia."
    },
    {
      question: "¿Puedo personalizar los herrajes, colores y tipo de iluminación?",
      answer: "Absolutamente. Cada proyecto es un lienzo en blanco: puedes elegir el tono de luz (cálido 3000K, neutro 4000K), jaladeras embutidas, perfil gola, herrajes push-to-open, chapas naturales o lacas poliuretánicas con el código de color exacto que desees."
    }
  ],

  // Testimonios de Clientes Verificados
  testimonials: [
    {
      name: "Arq. Mariana Landeros",
      role: "Diseñadora de Interiores • Residencia Polanco",
      rating: 5,
      comment: "jossCarpi fabricó la cocina integral y los paneles de TV para uno de mis proyectos más exigentes. La precisión en los cortes a 45 grados y el tono exacto del tzalam superaron mis expectativas. 100% recomendados.",
      project: "Cocina Gourmet & Panel Alistonado"
    },
    {
      name: "Lic. Carlos E. Mendoza",
      role: "Propietario • Depto Santa Fe",
      rating: 5,
      comment: "El configurador web me dio una idea muy clara de precio. Agendamos la visita, me mostraron el render 3D y en pocos días tenía mi clóset vestidor instalado con iluminación LED. El trato y la puntualidad fueron impecables.",
      project: "Walk-in Closet Boutique"
    },
    {
      name: "Dra. Sofía Villaseñor",
      role: "Clínica Holística • Roma Norte",
      rating: 5,
      comment: "Solicité una mesa de parota de 3 metros y piezas especiales para mi clínica. La veta de la madera es espectacular, sólida y con un tacto sedoso que todos los pacientes elogian. Gran maestría artesanal.",
      project: "Mesa Parota Live Edge & Mobiliario"
    }
  ]
};

window.JOSS_DATA = JOSS_DATA;
