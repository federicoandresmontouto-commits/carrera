// Carreras de grado de UCEMA (sin BA). Fuente: páginas de cada carrera en ucema.edu.ar/grado.
// Formato de cada materia: texto simple. "1|" o "2|" = semestre del plan (1° o 2° cuatrimestre).
// "*" al inicio = materia electiva u optativa (el nombre se puede editar en la página).
(function () {
  "use strict";

  const CARRERAS = [
    {
      id: "cps", nombre: "Licenciatura en Ciencias Políticas", color: "#6E3B5E",
      dobles: ["lec", "lia", "ri", "lmk"],
      anios: [
        ["Elementos de Ciencia Política","Sociología","Principios de Macroeconomía","Principios de Microeconomía","Elementos de Administración","Lógica y Metodología de las Ciencias","Introducción al Pensamiento Computacional","Análisis Matemático","Álgebra Lineal","Taller de Aplicación I: Ideas, poder y contexto","Taller de Aplicación II: Organizaciones Nacionales e Internacionales"],
        ["Historia","Análisis Político I","Análisis Político II","Comunicación Escrita","Filosofía","Historia del Pensamiento Político I","Historia del Pensamiento Económico y Social","Introducción a las Relaciones Internacionales","Introducción a la Probabilidad y Estadística","Taller de Aplicación III: Excel Avanzado"],
        ["Historia Política Argentina","Relaciones Internacionales","Historia del Pensamiento Político II","Instituciones del Derecho","Sistemas Políticos Comparados","Historia Internacional","*Materia Electiva I","*Materia Electiva II"],
        ["Derecho Constitucional","Opinión Pública y Comunicación Política","Seminario de Tesis","Análisis de Políticas Públicas","Liderazgo","Tópicos de Política Nacional","*Materia Electiva III","*Materia Electiva IV","Trabajo Final de Graduación"]
      ]
    },
    {
      id: "ri", nombre: "Licenciatura en Relaciones Internacionales", color: "#2C6E7F",
      dobles: ["cps", "lec", "lia"],
      anios: [
        ["Análisis Matemático","Elementos de Administración","Lógica y Metodología de las Ciencias","Introducción al Pensamiento Computacional","Principios de Microeconomía","Taller de Aplicación I: Análisis y Comunicación Política","Elementos de Ciencias Políticas","Sociología","Principios de Macroeconomía","Álgebra Lineal","Taller de Aplicación II: Organizaciones Nacionales e Internacionales"],
        ["Historia","Introducción a la Probabilidad y Estadística","Análisis Político I","Comunicación Escrita","Análisis Político II","Historia del Pensamiento Político","Historia del Pensamiento Económico y Social","Introducción a las Relaciones Internacionales","Taller de Aplicación II: Excel Avanzado"],
        ["Historia Política Argentina","Relaciones Internacionales","Política Exterior Argentina","*Materia Electiva I","Instituciones del Derecho","Sistemas Políticos Comparados","Relaciones Económicas Internacionales","*Materia Electiva II"],
        ["Derecho Constitucional","Opinión Pública y Comunicación Política","Organización y Derecho Internacional","*Materia Electiva III","Análisis de las Políticas Públicas","Relaciones Internacionales Latinoamericanas","Tópicos de Política Mundial","*Materia Electiva IV","Seminario de Tesis","Trabajo Final de Graduación"]
      ]
    },
    {
      id: "abo", nombre: "Abogacía", color: "#7C5A2E",
      dobles: [],
      anios: [
        ["1|Teoría del Estado, Teoría General y Filosofía del Derecho","1|Teoría General de los Derechos Humanos, Derechos y Garantías Constitucionales","1|Pensamiento Científico","1|Instituciones del Derecho Civil","2|Teoría General de las Obligaciones Civiles y Comerciales","2|Derecho Comercial","2|Derecho Penal: Parte General y Procesal Penal","2|Análisis Económico y Financiero del Derecho"],
        ["1|Derecho Constitucional","1|Contratos Civiles y Comerciales: Parte General","1|Derecho de Daños, Responsabilidad Civil y Defensa del Consumidor","1|Principios de Microeconomía","2|Sociedades Civiles y Comerciales","2|Derecho Penal: Parte Especial","2|Derechos Reales","2|Derecho Administrativo"],
        ["1|Finanzas Públicas y Derecho Tributario","1|Derecho del Trabajo, Política Laboral y Seguridad Social","1|Derecho Internacional Público","1|*Materia Electiva I","2|Derecho Procesal Civil y Comercial","2|Derecho de Familia","2|Derecho Financiero: Bancos y Mercado de Capitales","2|*Materia Electiva II"],
        ["1|Derecho de los Negocios Internacionales","1|Fundamentos de las Finanzas de Empresa","1|Contratos Civiles y Comerciales: Parte Especial","1|*Materia Electiva III","2|Derecho de la Integración y Comunitario","2|Derecho de Sucesiones","2|Concursos y Quiebras","2|*Materia Electiva IV"]
      ]
    },
    {
      id: "ia", nombre: "Ingeniería en Inteligencia Artificial", color: "#3B3F8F",
      dobles: [],
      anios: [
        ["Programación I - IA","Matemática Discreta","Álgebra","Taller I","Elementos de Administración","Fundamentos de Informática - IA","Introducción a la Inteligencia Artificial","Análisis Matemático","Taller II","Física I"],
        ["Física II","Introducción a la Probabilidad y Estadística","Programación II – IA","Base de Datos I","Taller III","Diseño y Análisis de Algoritmos","Análisis Matemático Multivariado","Estadística para la Toma de Decisiones","Inteligencia Artificial: Principios y Técnicas"],
        ["Matemática para Machine Learning","Sistemas y Arquitectura de Computadoras","Teoría de la Computación","Aprendizaje Automático","Optimización Convexa","Reinforcement Learning","Algoritmos Modernos","Big Data & Business Analytics"],
        ["Habilidades para el Liderazgo","Aprendizaje Profundo","Criptografía y Seguridad Informática","*Materia electiva I","Taller IV","Human-Computer Interaction","Inteligencia Artificial para el Procesamiento de Lenguaje Natural","Inteligencia Artificial para la Visión Computacional","*Materia electiva II","Taller V"],
        ["La Lente Computacional: Ciencias, Filosofía y Ética","Valuación y Management de Proyectos - IA","Práctica Profesional Supervisada","*Materia electiva III","*Materia electiva IV","Entrepreneurship – IA","Proyecto Final Integrador","*Materia electiva V","*Materia electiva VI"]
      ]
    },
    {
      id: "inf", nombre: "Ingeniería en Informática", color: "#1D5C8C",
      dobles: [],
      anios: [
        ["1|Análisis Matemático I","1|Fundamentos de Informática","1|Teoría de la Información","1|Matemática Discreta","2|Elementos de Administración","2|Física I","2|Programación I","2|Álgebra"],
        ["1|Física II","1|Probabilidad y Estadística","1|Programación II","1|Base de Datos I","2|Algoritmos y Estructura de Datos","2|Análisis Matemático II","2|Estadística para la toma de decisiones","2|Técnicas Digitales"],
        ["1|Análisis Matemático III","1|Lenguajes Formales y Teoría de la Computación","1|Arquitectura de Computadoras","1|Programación III","2|Análisis Numérico","2|Redes de Computadoras","2|Sistemas Operativos","2|Base de Datos II"],
        ["1|Project Management","1|Simulación de Sistemas","1|Sistemas de Información","1|Laboratorio de Informática","2|Arquitectura de Aplicaciones","2|Inteligencia Artificial","2|Metodología de Diseño de Sistemas","2|Seguridad Informática"],
        ["1|Big Data & Business Analytics","1|Tópicos Avanzados de IA","1|Ingeniería de Software","1|Práctica Profesional Supervisada (PPS)","1|*Materia Electiva 1","2|Entrepreneurship Tecnológico","2|Gestión ambiental","2|Ingeniería Legal","2|Proyecto Final Integrador","2|*Materia Electiva 2"]
      ]
    },
    {
      id: "lia", nombre: "Licenciatura en Administración de Empresas", color: "#3E7D5A",
      dobles: ["lnd", "lmk", "ccp", "lian", "liem", "lec", "cps", "ri"],
      anios: [
        ["Elementos de Administración","Análisis Matemático","Lógica y Metodología de las Ciencias","Introducción al Pensamiento Computacional","Principios de Microeconomía","Taller I: La Administración en Acción","Elementos de Ciencia Política","Elementos de Contabilidad","Principios de Macroeconomía","Álgebra Lineal","Taller II: Comunicación Escrita"],
        ["Historia","Introducción a la Probabilidad y Estadística","Información Financiera y Gerencial de la Empresa","Microeconomía","Costos","Estadística para la Toma de Decisiones","Instituciones del Derecho","Macroeconomía","Taller III: Excel Avanzado"],
        ["Cálculo Financiero","Marketing Estratégico","Procesos Administrativos y Control Interno","Sistemas de Información","Taller IV: Gestión de Carrera","Control de Gestión","Administración de Recursos Humanos","Organización y Estrategia de la Empresa","*Taller V - Electivo","*Materia Electiva I"],
        ["Gestión de Operaciones","Finanzas de Empresa","Impuestos","Teoría de las Decisiones","*Materia Electiva II","Derecho Empresarial","Dirección Estratégica","Entrepreneurship","*Materia Electiva III","Trabajo Final de Graduación"]
      ]
    },
    {
      id: "lnd", nombre: "Licenciatura en Negocios Digitales", color: "#5B6B2F",
      dobles: ["lia", "lian", "lmk", "liem", "ccp"],
      anios: [
        ["Introducción al Pensamiento Computacional","Elementos de Administración","Lógica y Metodología de las Ciencias","Análisis Matemático","Taller I: La Administración en Acción","Álgebra Lineal","Principios de Microeconomía","Elementos de Ciencia Política","Elementos de Contabilidad","Principios de Macroeconomía","Taller II: Comunicación Escrita"],
        ["Fundamentos de Informática","Introducción a la Probabilidad y Estadística","Introducción a los Negocios Digitales","Programación Web","Microeconomía","Costos","Estadística para la Toma de Decisiones","Macroeconomía","Taller III: Excel Avanzado"],
        ["Marketing Estratégico","Comercio Electrónico","Sistemas de Información","Cálculo Financiero","Taller IV: Gestión de Carrera","Analítica Digital","Control de Gestión","Administración de Recursos Humanos","*Taller V - Electivo","*Materia Optativa I"],
        ["Marketing Digital","Negocios Digitales Avanzados","Entrepreneurship","Gestión de Operaciones","Finanzas de Empresa","Dirección Estratégica","*Materia Optativa II","*Materia Optativa III","*Materia Optativa IV","Trabajo Final de Graduación"]
      ]
    },
    {
      id: "lian", nombre: "Licenciatura en Analítica de Negocios", color: "#F59A4E",
      dobles: ["lnd", "lia", "ccp", "lmk", "liem"],
      anios: [
        ["Análisis Matemático","Elementos de Administración","Lógica y Metodología de las Ciencias","Introducción al Pensamiento Computacional","Principios de Microeconomía","Taller I: La Administración en Acción","Elementos de Ciencia Política","Elementos de Contabilidad","Principios de Macroeconomía","Álgebra Lineal","Taller II: Comunicación Escrita"],
        ["Fundamentos de Informática","Introducción a la Probabilidad y Estadística","Gestión y Visualización de Datos","Microeconomía","Costos","Estadística para la Toma de Decisiones","Programación Orientada a Objetos","Macroeconomía","Taller III: Excel Avanzado"],
        ["Cálculo Financiero","Marketing Estratégico","Big Data","Sistemas de Información","Taller IV: Gestión de Carrera","Control de Gestión","Administración de Recursos Humanos","Analítica de Negocios","*Taller de Aplicación V (electivo)","*Materia Electiva I"],
        ["Gestión de Operaciones","Finanzas de Empresa","Inteligencia Artificial","*Materia Electiva II","*Materia Electiva III","Analítica de Negocios Avanzada","Dirección Estratégica","Entrepreneurship","*Materia Electiva IV","Trabajo Final de Graduación"]
      ]
    },
    {
      id: "lmk", nombre: "Licenciatura en Marketing", color: "#B23A6B",
      dobles: ["lia", "lnd", "ccp", "cps", "lian", "lec"],
      anios: [
        ["Introducción al Marketing","Análisis Matemático","Elementos de Administración","Taller de Administración en Acción","Sociología","Lógica y Metodología de las Ciencias","Taller de Comunicación Escrita","Álgebra lineal","Introducción al pensamiento computacional","Principios de Microeconomía","Principios de Macroeconomía"],
        ["Comportamiento del Consumidor","Desarrollo y Gestión de Producto","Investigación de Mercado","Estrategias de Distribución y Logística","Introducción a la Probabilidad y la Estadística","Estadística para la toma de decisiones","Microeconomía","Control de Gestión","Taller Manejo de Planillas de Cálculo"],
        ["Comunicaciones Integradas de Marketing","Política de Precios","Marketing Analytics","Teoría de las Decisiones","Organización y Estrategia de la Empresa","Administración de Recursos Humanos","*Materia Electiva I","*Materia Electiva II","Taller de Aplicación IV","Taller de Aplicación V"],
        ["Marketing Digital","Gestión de la Experiencia del Consumidor","Marketing Avanzado","Entrepreneurship","Dirección Estratégica","Finanzas de Empresa","*Materia Electiva III","*Materia Electiva IV","Trabajo Final de Graduación"]
      ]
    },
    {
      id: "lfi", nombre: "Licenciatura en Finanzas", color: "#B8860B",
      dobles: ["lec", "ccp"],
      anios: [
        ["Análisis Matemático","Elementos de Administración","Lógica y Metodología de las Ciencias","Introducción al pensamiento computacional","Taller de Aplicación I","Taller de Aplicación II","Elementos de Ciencia Política","Elementos de Contabilidad","Álgebra lineal","Principios de Microeconomía","Principios de Macroeconomía"],
        ["Cálculo Financiero","Introducción a la Probabilidad y la Estadística","Información Financiera y Gerencial de la Empresa","Análisis Matemático Multivariado","Mercados Financieros","Macroeconomía","Estadística para la toma de decisiones","Microeconomía","Taller de Aplicación II"],
        ["Teoría Financiera de la Valuación","Estados Financieros","Econometría","Finanzas de Empresa","Futuros, Opciones y Swaps","Finanzas Matemática","Contabilidad Internacional","*Materia Optativa I"],
        ["Valuación de Empresas","Tópicos Avanzados de Finanzas de Empresas","Ingeniería Financiera","Instrumentos de Renta Fija","Administración de Portafolios de Inversión","Administración de Riesgos Financieros","*Materia Optativa II","*Materia Optativa III","Trabajo Final de Graduación"]
      ]
    },
    {
      id: "act", nombre: "Actuario", color: "#5A6E82",
      dobles: [],
      anios: [
        ["Análisis Matemático","Elementos de Administración","Lógica y Metodología de las Ciencias","Introducción al Pensamiento Computacional","Principios de Microeconomía","Derecho de Seguros","Elementos de Contabilidad","Principios de Macroeconomía","Álgebra Lineal"],
        ["Cálculo Financiero","Introducción a la Probabilidad y Estadística","Microeconomía","Mercados Financieros","Estadística para la Toma de Decisiones","Análisis Matemático Multivariado","Macroeconomía","*Materia Electiva","Taller de Aplicación I"],
        ["Teoría Financiera de la Valuación","Estadística Aplicada","Finanzas de Empresa","Futuros, Opciones y Swaps","Finanzas Matemáticas","Análisis Numérico","Biometría Aplicada a la Ciencia Actuarial","Seguros Patrimoniales"],
        ["Seguros Personales","Tópicos Avanzados de Finanzas de la Empresa","Reaseguro","Instrumentos de Renta Fija","Aspectos Actuariales de la Teoría del Riesgo","Administración de Riesgos Financieros","Seguridad Social","*Materia Electiva II"]
      ]
    },
    {
      id: "ccp", nombre: "Contador Público", color: "#1F4E3D",
      dobles: ["lia", "lmk", "lec", "lfi", "lian", "lnd"],
      anios: [
        ["Análisis Matemático I","Elementos de Administración","Lógica y Metodología de las Ciencias","Introducción al Pensamiento Computacional","Principios de Microeconomía","Taller de Aplicación I","Elementos de Ciencia Política","Elementos de Contabilidad","Principios de Macroeconomía","Álgebra Lineal","Taller de Aplicación II"],
        ["Historia","Introducción a la Probabilidad y Estadística","Información Financiera y Gerencial de la Empresa","Microeconomía","Costos","Estadística para la Toma de Decisiones","Instituciones del Derecho","Macroeconomía","Taller de Aplicación III"],
        ["Cálculo Financiero","Estados Financieros","Procesos Administrativos y Control Interno","Sistemas de Información","Control de Gestión","Derecho Empresarial","Organización y Estrategia de la Empresa","*Materia Electiva I"],
        ["Derecho y Política Laboral","Impuestos I","*Materia Electiva II","*Materia Electiva III","Auditoría","Concursos y Quiebras","Contabilidad Internacional","Impuestos II","Práctica Profesional Supervisada"]
      ]
    },
    {
      id: "lec", nombre: "Licenciatura en Economía", color: "#5E4B9E",
      dobles: ["ccp", "cps", "lmk", "lia", "ri", "lfi"],
      anios: [
        ["Análisis Matemático","Elementos de Administración","Lógica y Metodología de las Ciencias","Introducción al Pensamiento Computacional","Principios de Microeconomía","Taller de Aplicación I","Elementos de Ciencias Políticas","Elementos de Contabilidad","Principios de Macroeconomía","Álgebra Lineal","Taller de Aplicación II"],
        ["Historia","Introducción a la Probabilidad y Estadística","Información Financiera y Gerencial de la Empresa","Microeconomía Intermedia","Análisis Matemático Multivariado","Estadística para la Toma de Decisiones","Historia del Pensamiento Económico y Social","Macroeconomía Intermedia","Taller de Aplicación III"],
        ["Econometría","Macroeconomía Avanzada","Microeconomía Avanzada","*Materia Optativa I","Comercio Internacional","Economía Laboral","Economía Monetaria","Optimización Dinámica"],
        ["Crecimiento Económico","Economía Monetaria Internacional","Organización Industrial","*Materia Optativa II","Finanzas Públicas","Teoría del Desarrollo","Tópicos Avanzados en Finanzas","*Materia Optativa III"]
      ]
    },
    {
      id: "liem", nombre: "Licenciatura en Economía Empresarial", color: "#A31621",
      dobles: ["lian", "lia", "lnd"],
      anios: [
        ["Análisis Matemático","Elementos de Administración","Lógica y Metodología de las Ciencias","Introducción al Pensamiento Computacional","Principios de Microeconomía","Taller de Aplicación I","Elementos de Ciencia Política","Elementos de Contabilidad","Principios de Macroeconomía","Álgebra Lineal","Taller de Aplicación II"],
        ["Historia","Introducción a la Probabilidad y Estadística","Información Financiera y Gerencial de la Empresa","Microeconomía","Costos","Estadística para la Toma de Decisiones","Análisis Matemático Multivariado","Macroeconomía","Taller de Aplicación III"],
        ["Econometría","Marketing Estratégico","Cálculo Financiero","Sistemas de Información","Taller de Aplicación IV","Control de Gestión","Mercados Financieros","Organización y Estrategia de la Empresa","*Materia Optativa I"],
        ["Gestión de Operaciones","Finanzas de Empresa","*Materia Optativa II","Teoría de las Decisiones","*Materia Optativa III","Organización Industrial","Estrategia Competitiva","Entrepreneurship","*Materia Optativa IV","Trabajo Final de Graduación"]
      ]
    }
  ];

  // Lo que muestra cada página para doble titulación. Son las carreras que la página de cada una lista,
  // más las que listan a esa carrera (la relación se toma en los dos sentidos).
  // Abogacía, Actuario, Ingeniería en IA e Ingeniería en Informática no tienen opciones publicadas.
  const porId = {};
  CARRERAS.forEach(c => porId[c.id] = c);
  CARRERAS.forEach(c => c.dobles.forEach(d => {
    if (!porId[d].dobles.includes(c.id)) porId[d].dobles.push(c.id);
  }));

  window.UCEMA_CARRERAS = CARRERAS;
  window.UCEMA_CARRERAS_POR_ID = porId;
})();
