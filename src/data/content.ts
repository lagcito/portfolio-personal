export type Lang = 'es' | 'en';
export const langs: Lang[] = ['es', 'en'];

type T = Record<Lang, string>;
type TL = Record<Lang, string[]>;

export const ui = {
  role: {
    es: 'Bioquímico · Citometría de flujo y hematología · Desarrollo de software',
    en: 'Biochemist · Flow cytometry & hematology · Software development',
  },
  intro: {
    es: 'Bioquímico en oncohematología (Mar del Plata, Argentina). Diagnostico con citometría de flujo multiparamétrica y construyo el software que necesito para analizarla y gestionar el laboratorio.',
    en: 'Biochemist in oncohematology (Mar del Plata, Argentina). I diagnose with multiparametric flow cytometry and build the software I need to analyze it and run the lab.',
  },
  software: { es: 'Software', en: 'Software' },
  works: { es: 'Trabajos científicos', en: 'Scientific work' },
  worksIntro: {
    es: 'Trabajos presentados en congresos y jornadas, agrupados por área.',
    en: 'Work presented at congresses and meetings, grouped by area.',
  },
  about: { es: 'Sobre mí', en: 'About' },
  contact: { es: 'Contacto', en: 'Contact' },
  training: { es: 'Formación', en: 'Training' },
  trainingMore: { es: 'Otros cursos y actividades', en: 'Other courses and activities' },
  trainingIntro: { es: 'Formación principal en oncohematología, citometría y bioinformática.', en: 'Main training in oncohematology, flow cytometry and bioinformatics.' },
  more: { es: 'Ver más', en: 'Learn more' },
  back: { es: '← Volver', en: '← Back' },
  features: { es: 'Qué hace', en: 'What it does' },
  screens: { es: 'Capturas', en: 'Screenshots' },
  closed: {
    es: 'Software propietario, no es open source. Las capturas usan datos de demostración o desidentificados.',
    en: 'Proprietary software, not open source. Screenshots use demo or de-identified data.',
  },
  aboutText: {
    es: 'Soy bioquímico (UNMDP) y trabajo desde 2022 en oncohematología en el Laboratorio Fares Taie, con citometría de flujo multiparamétrica, control de calidad y validación de métodos. Uso R y Python para análisis de datos clínicos y de citometría (incluido FlowSOM), y desarrollo herramientas propias para el laboratorio. Disponible para reubicación y viajes.',
    en: 'I am a biochemist (UNMDP) working in oncohematology at Laboratorio Fares Taie since 2022, with multiparametric flow cytometry, quality control and method validation. I use R and Python for clinical and cytometry data analysis (including FlowSOM) and build my own tools for the lab. Open to relocation and travel.',
  },
  cv: { es: 'Currículum disponible a pedido.', en: 'CV available on request.' },
} satisfies Record<string, T>;

export interface Project {
  slug: string;
  name: string;
  status: T;
  tagline: T;
  description: T;
  features: TL;
  stack: string[];
  shots: { src: string; alt: T }[];
}

export const projects: Project[] = [
  {
    slug: 'gateasy',
    name: 'Gateasy',
    status: { es: 'Alpha funcional', en: 'Functional alpha' },
    tagline: {
      es: 'Análisis de citometría de flujo, manual y automatizado, 100% local.',
      en: 'Flow cytometry analysis, manual and automated, 100% local.',
    },
    description: {
      es: 'Aplicación de escritorio para analizar archivos FCS. Combina el gating manual clásico con herramientas de análisis automatizado, y corre todo en tu propia computadora: los datos no salen de ella. Uso para investigación (RUO).',
      en: 'Desktop application for analyzing FCS files. It combines classic manual gating with automated analysis tools, and everything runs on your own computer: data never leaves it. Research use only (RUO).',
    },
    features: {
      es: [
        'Gating manual: rectángulo, polígono, lazo, elipse, intervalo y cuadrantes, con árbol de poblaciones y estadísticas por canal.',
        'Poblaciones en dos capas: unir, limpiar, intersectar y separar.',
        'Densidad, dot plot e histogramas; escalas lineal y logicle; compensación.',
        'UMAP, t-SNE, PCA, HDBSCAN y FlowSOM, con mapa de nodos (star chart), grilla por marcador y heatmap por metacluster.',
        'Control de calidad de flujo y selección de singletes; autogating de punta a punta.',
        'Registro de auditoría de cada acción, deshacer/rehacer, reportes e instalador para Windows.',
      ],
      en: [
        'Manual gating: rectangle, polygon, lasso, ellipse, interval and quadrants, with population tree and per-channel statistics.',
        'Two-layer populations: merge, clean, intersect and split.',
        'Density, dot plot and histograms; linear and logicle scales; compensation.',
        'UMAP, t-SNE, PCA, HDBSCAN and FlowSOM, with node map (star chart), per-marker grid and per-metacluster heatmap.',
        'Flow quality control and singlet selection; end-to-end autogating.',
        'Audit log of every action, undo/redo, reports and a Windows installer.',
      ],
    },
    stack: ['Electron', 'React', 'TypeScript', 'Python', 'R'],
    shots: [
      { src: 'gateasy-gating.png', alt: { es: 'Gating rectangular sobre FSC/SSC con zoom', en: 'Rectangular gating on FSC/SSC with zoom' } },
      { src: 'gateasy-tools.png', alt: { es: 'Herramientas de análisis: UMAP, t-SNE, FlowSOM, HDBSCAN y control de calidad', en: 'Analysis tools: UMAP, t-SNE, FlowSOM, HDBSCAN and quality control' } },
      { src: 'gateasy-umap.png', alt: { es: 'Proyección UMAP de una muestra de demostración', en: 'UMAP projection of a demo sample' } },
      { src: 'gateasy-flowsom.png', alt: { es: 'FlowSOM: mapa de nodos coloreado por metacluster', en: 'FlowSOM: node map colored by metacluster' } },
      { src: 'gateasy-heatmap.png', alt: { es: 'Heatmap de medianas por marcador y metacluster', en: 'Heatmap of per-marker medians by metacluster' } },
    ],
  },
  {
    slug: 'flow-platform',
    name: 'Flow Platform',
    status: { es: 'En desarrollo', en: 'In development' },
    tagline: {
      es: 'Análisis en batch de muchos archivos de citometría a la vez.',
      en: 'Batch analysis of many cytometry files at once.',
    },
    description: {
      es: 'Programa de escritorio para trabajar con cohortes completas de archivos FCS: comparar su metadata y su fluorescencia, curar los datos, corregir la variación entre archivos y automatizar el gating. Es híbrido: interfaz visual primero, con el código siempre visible y editable, y un asistente de IA que opera sobre ese código. Nació de un problema concreto (el análisis de CD4 en una cohorte de 125 archivos), pero el motor es general.',
      en: 'Desktop program for working with whole cohorts of FCS files: compare their metadata and fluorescence, curate the data, correct between-file variation and automate gating. It is hybrid: visual interface first, with the code always visible and editable, and an AI assistant that operates on that code. It started from a concrete problem (CD4 analysis on a 125-file cohort), but the engine is general.',
    },
    features: {
      es: [
        'Cohorte: resumen, compensación, selección y tabla de archivos, con los nombres de pacientes protegidos por defecto.',
        'Espacio de trabajo de gating con plots encadenados y gates por archivo.',
        'Entrenamiento y evaluación de modelos de gating: reparto al azar entrenamiento/validación, revisión y modelos guardados.',
        'Analizar muestra: aplica un modelo guardado a una muestra nueva, con gates editables.',
        'Proyectos guardados.',
      ],
      en: [
        'Cohort: summary, compensation, selection and file table, with patient names protected by default.',
        'Gating workspace with chained plots and per-file gates.',
        'Gating model training and evaluation: random training/validation split, review and saved models.',
        'Analyze sample: applies a saved model to a new sample, with editable gates.',
        'Saved projects.',
      ],
    },
    stack: ['Python', 'React', 'TypeScript', 'Vite'],
    shots: [
      { src: 'flowplatform-workspace.png', alt: { es: 'Espacio de trabajo de gating sobre una cohorte de 125 archivos', en: 'Gating workspace over a 125-file cohort' } },
    ],
  },
  {
    slug: 'flowlab',
    name: 'FlowLab',
    status: { es: 'v2 en uso diario · v3 en desarrollo', en: 'v2 in daily use · v3 in development' },
    tagline: {
      es: 'Inventario y gestión de un laboratorio de citometría.',
      en: 'Inventory and management for a flow cytometry lab.',
    },
    description: {
      es: 'Sistema de gestión para laboratorios de citometría en oncohematología: reactivos, viales, paneles de anticuerpos, compras y corridas. Nació como herramienta interna, hoy se usa todos los días en el laboratorio, y la v3 lo rehace como producto multi-laboratorio: un servidor en la red local y puestos que se usan desde el navegador.',
      en: 'Management system for oncohematology flow cytometry labs: reagents, vials, antibody panels, purchasing and runs. It started as an internal tool and is used daily in the lab; v3 rebuilds it as a multi-lab product: a server on the local network with workstations used from the browser.',
    },
    features: {
      es: [
        'Inventario de anticuerpos y reactivos generales, con saldo por vial, vencimientos y control de stock.',
        'Paneles de anticuerpos con versiones, avisos de vencimiento y reemplazo de anticuerpos.',
        'Compras: necesidades, pedidos y presupuestos en PDF.',
        'Orden del LIS, log diario y drogas para tests in vitro.',
        'Usuarios y roles, auditoría con cadena de hashes y respaldos cifrados con copia externa.',
      ],
      en: [
        'Antibody and general reagent inventory, with per-vial balance, expirations and stock control.',
        'Antibody panels with versions, expiration warnings and antibody replacement.',
        'Purchasing: needs, orders and PDF quotes.',
        'LIS order import, daily log and drugs for in vitro tests.',
        'Users and roles, hash-chained audit trail and encrypted backups with an external copy.',
      ],
    },
    stack: ['React', 'TypeScript', 'FastAPI', 'SQLite'],
    shots: [
      { src: 'flowlab-inventario.jpg', alt: { es: 'Inventario con saldo por vial y vencimientos', en: 'Inventory with per-vial balance and expirations' } },
      { src: 'flowlab-paneles.jpg', alt: { es: 'Lista de paneles con avisos', en: 'Panel list with warnings' } },
      { src: 'flowlab-inicio.jpg', alt: { es: 'Inicio con resumen de inventario, compras y actividad', en: 'Home with inventory, purchasing and activity summary' } },
    ],
  },
];

export type Area = 'aging' | 'flow' | 'qc' | 'immuno';
export const areas: Record<Area, T> = {
  aging: { es: 'Envejecimiento y longevidad', en: 'Aging and longevity' },
  flow: { es: 'Citometría de flujo y hematología', en: 'Flow cytometry and hematology' },
  qc: { es: 'Control de calidad', en: 'Quality control' },
  immuno: { es: 'Inmunología, alergia y reproducción', en: 'Immunology, allergy and reproduction' },
};

export interface Work {
  area: Area;
  title: T;
  venue: string;
  year: number;
  note?: T;
  detail?: T;
  links?: { label: T; url: string }[];
}

export const works: Work[] = [
  // --- Envejecimiento y longevidad
  {
    area: 'aging',
    title: {
      es: 'Un marco para implementar relojes de edad biológica sin datos de supervivencia: recentrado poblacional y validación de un modelo derivado de PhenoAge en Argentina',
      en: 'A Framework for Implementing Biological Age Clocks Without Survival Data: Population Recentering and Validation of a PhenoAge-Derived Model in Argentina',
    },
    venue: 'IFCC WorldLab',
    year: 2026,
    note: { es: 'Póster PP1050 y presentación en el IFCC Forum for Young Scientists, Nueva Delhi (25/10/2026)', en: 'Poster PP1050 and talk at the IFCC Forum for Young Scientists, New Delhi (25 Oct 2026)' },
    links: [{ label: { es: 'Programa IFCC ↗', en: 'IFCC programme ↗' }, url: 'https://enews.ifcc.org/enews-october-2026/' }],
    detail: {
      es: 'Recentrado poblacional (sin mortalidad) y validación externa sobre 126.515 pacientes de un laboratorio privado de Mar del Plata (2020-2025). Reloj de seis biomarcadores: r = 0,964 frente a NHANES IV; 27 de 36 biomarcadores externos significativos.',
      en: 'Population recentering (no mortality data) and external validation on 126,515 patients from a private laboratory in Mar del Plata (2020-2025). Six-biomarker clock: r = 0.964 against NHANES IV; 27 of 36 external biomarkers significant.',
    },
  },
  // --- Citometría de flujo y hematología
  {
    area: 'flow',
    title: {
      es: 'Validación externa de un score diagnóstico para neoplasias linfoides B crónicas en pacientes ambulatorios',
      en: 'External validation of a diagnostic score for chronic B-cell lymphoid neoplasms in outpatients',
    },
    venue: 'CUBRA',
    year: 2025,
    note: { es: 'Primer Premio, Trabajo Científico', en: 'First Prize, Scientific Work' },
  },
  {
    area: 'flow',
    title: {
      es: 'Alteraciones del perfil inmune en síndromes linfoproliferativos B crónicos: aporte de la citometría de flujo multiparamétrica mediante exploración de patrones con análisis multivariado',
      en: 'Immune profile alterations in chronic B-cell lymphoproliferative disorders: contribution of multiparametric flow cytometry through pattern exploration using multivariate analysis',
    },
    venue: 'SAH',
    year: 2025,
  },
  {
    area: 'flow',
    title: {
      es: 'Score de laboratorio para el diagnóstico de neoplasias linfoides B crónicas en pacientes ambulatorios',
      en: 'Laboratory score for the diagnosis of chronic B-cell lymphoid neoplasms in outpatients',
    },
    venue: 'SAH',
    year: 2023,
    note: { es: 'También presentado como póster en CALILAB 2024', en: 'Also presented as a poster at CALILAB 2024' },
    links: [{ label: { es: 'Listado CALILAB 2024 ↗', en: 'CALILAB 2024 listing ↗' }, url: 'https://intercloudy.contilatam.com/panel/tema-libre/34/calilab-2024-comunicaciones-libres' }],
  },
  {
    area: 'flow',
    title: {
      es: 'Validación de un pipeline automatizado para la cuantificación de linfocitos T CD4+ y CD8+ con control de calidad integrado',
      en: 'Validation of an automated pipeline for CD4+ and CD8+ T-lymphocyte quantification with integrated quality control',
    },
    venue: 'CALILAB',
    year: 2026,
    links: [{ label: { es: 'Congreso ↗', en: 'Congress ↗' }, url: 'https://calilab.fba.org.ar/' }],
  },
  // --- Control de calidad
  {
    area: 'qc',
    title: {
      es: 'Pequeños sesgos analíticos, grandes diferencias clínicas: un modelo de impacto basado en la evaluación externa de calidad de linfocitos CD4+',
      en: 'Small analytical biases, large clinical differences: an impact model based on external quality assessment of CD4+ lymphocyte counts',
    },
    venue: 'CALILAB',
    year: 2026,
    links: [{ label: { es: 'Congreso ↗', en: 'Congress ↗' }, url: 'https://calilab.fba.org.ar/' }],
    detail: {
      es: 'Sobre 5.863 visitas (2018-2025), corregir un sesgo leve y persistente detectado por PROGBA cambia la categoría clínica de CD4 en el 6,9% de las visitas.',
      en: 'Across 5,863 visits (2018-2025), correcting a mild, persistent bias flagged by PROGBA changes the CD4 clinical category in 6.9% of visits.',
    },
  },
  {
    area: 'qc',
    title: {
      es: 'Análisis longitudinal del desempeño analítico en la cuantificación de subpoblaciones linfocitarias mediante un programa de evaluación externa de calidad',
      en: 'Longitudinal analysis of analytical performance in lymphocyte subset quantification through an external quality assessment program',
    },
    venue: 'CALILAB',
    year: 2026,
    links: [{ label: { es: 'Congreso ↗', en: 'Congress ↗' }, url: 'https://calilab.fba.org.ar/' }],
  },
  // --- Inmunología, alergia y reproducción
  {
    area: 'immuno',
    title: {
      es: 'Incidencia de nuevos diagnósticos de VIH en un laboratorio privado',
      en: 'Incidence of new HIV diagnoses in a private laboratory',
    },
    venue: 'CALILAB',
    year: 2024,
    note: { es: 'Póster · coautor', en: 'Poster · co-author' },
    links: [{ label: { es: 'Listado CALILAB 2024 ↗', en: 'CALILAB 2024 listing ↗' }, url: 'https://intercloudy.contilatam.com/panel/tema-libre/34/calilab-2024-comunicaciones-libres' }],
  },
  {
    area: 'immuno',
    title: {
      es: 'Caracterización del microambiente endometrial en pacientes con falla reproductiva: asociación entre microbiota, inmunidad local y receptividad endometrial',
      en: 'Characterization of the endometrial microenvironment in patients with reproductive failure: association between microbiota, local immunity and endometrial receptivity',
    },
    venue: 'SAMeR',
    year: 2026,
  },
  {
    area: 'immuno',
    title: {
      es: 'IgE total y específica en lágrima en pacientes con sospecha de conjuntivitis alérgica: nuestra experiencia de 2015 a 2026',
      en: 'Total and specific IgE in tears in patients with suspected allergic conjunctivitis: our experience from 2015 to 2026',
    },
    venue: 'AAAIeC',
    year: 2026,
  },
  {
    area: 'immuno',
    title: {
      es: 'Activación linfocitaria in vitro inducida por fármacos: expresión de CD69 por citometría de flujo como marcador exploratorio en pacientes con sospecha de hipersensibilidad. Experiencia preliminar en un laboratorio clínico',
      en: 'In vitro drug-induced lymphocyte activation: CD69 expression by flow cytometry as an exploratory marker in patients with suspected hypersensitivity. Preliminary experience in a clinical laboratory',
    },
    venue: 'AAAIeC',
    year: 2025,
    note: { es: 'Tema Libre Seleccionado · 9 de agosto de 2025', en: 'Selected Free Communication · 9 August 2025' },
  },
  {
    area: 'immuno',
    title: {
      es: 'Evaluación bioquímica y genética de la histamina y la diamino oxidasa (DAO) en una cohorte de 248 pacientes: hallazgos preliminares',
      en: 'Biochemical and genetic evaluation of histamine and diamine oxidase (DAO) in a cohort of 248 patients: preliminary findings',
    },
    venue: 'AAAIeC',
    year: 2025,
    note: { es: 'Póster · coautor · 9 de agosto de 2025', en: 'Poster · co-author · 9 August 2025' },
  },
  {
    area: 'immuno',
    title: {
      es: 'Utilidad clínica de la inmunidad celular frente a SARS-CoV-2 y su correlación con la inmunidad humoral. Experiencia de un laboratorio de Mar del Plata',
      en: 'Clinical utility of SARS-CoV-2 cellular immunity testing and its correlation with humoral immunity. Experience from a laboratory in Mar del Plata',
    },
    venue: 'CALILAB',
    year: 2022,
    links: [{ label: { es: 'Listado CALILAB 2022 ↗', en: 'CALILAB 2022 listing ↗' }, url: 'https://intercloudy.contilatam.com/panel/tema-libre/12/calilab-2022-temas-libres' }],
  },
];

export interface Course {
  year: number;
  title: T;
  org: string;
  note?: T;
  main?: boolean;
}

export const training: Course[] = [
  { year: 2026, title: { es: 'Genómica y bioinformática aplicadas a la medicina de precisión', en: 'Genomics and bioinformatics applied to precision medicine' }, org: '' },
  { year: 2026, title: { es: 'Cursos avanzados de citometría de flujo', en: 'Advanced flow cytometry courses' }, org: 'GRCF' },
  { main: true, year: 2025, title: { es: 'Diplomatura en Oncohematología', en: 'Diploma in Oncohematology' }, org: 'Universidad Nacional Arturo Jauretche' },
  { year: 2025, title: { es: 'Workshop de EuroFlow (Santiago de Chile, 22-24 de mayo)', en: 'EuroFlow Workshop (Santiago, Chile, 22-24 May)' }, org: 'BD' },
  { year: 2025, title: { es: 'III Curso de Linfomas para no especialistas', en: 'Third Lymphoma Course for Non-Specialists' }, org: 'SOCHIHEM', note: { es: 'Nota 6,4 / 7', en: 'Grade 6.4 / 7' } },
  { year: 2025, title: { es: '27° Congreso Argentino de Hematología y 13° Congreso del Grupo Rioplatense de Citometría de Flujo', en: '27th Argentine Hematology Congress and 13th Rioplatense Flow Cytometry Group Congress' }, org: 'SAH', note: { es: 'Asistente', en: 'Attendee' } },
  { year: 2025, title: { es: 'Introducción a la bioinformática y la biología computacional', en: 'Introduction to bioinformatics and computational biology' }, org: 'UBA' },
  { year: 2025, title: { es: 'Introducción a la biología del envejecimiento', en: 'Introduction to the Biology of Aging' }, org: 'Buck Institute', note: { es: 'Completado el 11/03/2025', en: 'Completed 11 March 2025' } },
  { year: 2024, title: { es: 'Citometría de flujo y citomorfología en neoplasias oncohematológicas', en: 'Flow cytometry and cytomorphology in oncohematologic neoplasms' }, org: 'COFYBCF' },
  { year: 2024, title: { es: 'I Curso Avanzado de Citometría: síndromes linfoproliferativos (20 h)', en: 'First Advanced Cytometry Course: lymphoproliferative disorders (20 h)' }, org: 'GRCF' },
  { year: 2023, title: { es: 'Webinar: enfoques clínicos de la citometría de flujo en oncohematología', en: 'Webinar: clinical approaches to flow cytometry in oncohematology' }, org: 'Fundación ALAC' },
  { year: 2023, title: { es: 'Aplicaciones del análisis de High Resolution Melting (HRM)', en: 'High Resolution Melting (HRM) analysis applications' }, org: 'Instituto de Biología Molecular Aplicada' },
  { year: 2023, title: { es: 'Herramientas técnicas de biología molecular para el diagnóstico clínico', en: 'Molecular biology technical tools for clinical diagnosis' }, org: 'Instituto de Biología Molecular Aplicada' },
  { year: 2023, title: { es: 'GRCF · Cursos de citometría de flujo avanzada', en: 'GRCF · Advanced flow cytometry courses' }, org: 'GRCF' },
  { year: 2023, title: { es: 'Biomarcadores tumorales: estado actual y aplicaciones clínicas', en: 'Tumor biomarkers: current status and clinical applications' }, org: 'FABA' },
];
