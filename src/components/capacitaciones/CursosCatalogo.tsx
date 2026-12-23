import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  Monitor,
  BookOpen,
  ArrowUpRight,
  Filter,
  Flame,
  GraduationCap,
  Timer,
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// =========================================================================
// 1. IMPORTA TUS IMÁGENES AQUÍ (Ejemplo)
// =========================================================================

//==========
// Metrologia
//===========
import cursosMetro1 from "@/assets/images/cursos-Metrologia-y-Calibracion/1.MetrologiaBasica.png";
import cursosMetro2 from "@/assets/images/cursos-Metrologia-y-Calibracion/2.CalibracionyTrazabilidadMetrologica.png";
import cursosMetro3 from "@/assets/images/cursos-Metrologia-y-Calibracion/3.AseguramientoMetrologico.png";
import cursosMetro4 from "@/assets/images/cursos-Metrologia-y-Calibracion/4.EstadisticaAplicada.png";
import cursosMetro5 from "@/assets/images/cursos-Metrologia-y-Calibracion/5.EstimaciondeIncertidumbre.png";
import cursosMetro6 from "@/assets/images/cursos-Metrologia-y-Calibracion/6.ValidacionDeMetodosCalibracion.png";
import cursosMetro7 from "@/assets/images/cursos-Metrologia-y-Calibracion/7.AseguramientoDeLaValidezDeResultados.png";
import cursosMetro8 from "@/assets/images/cursos-Metrologia-y-Calibracion/8.MetrologiaYAcreditacionDeLaboratorio.png";
import cursosMetro9 from "@/assets/images/cursos-Metrologia-y-Calibracion/9.InterpretaciondeCertificadosdeCalibracion.png";
import cursosMetro10 from "@/assets/images/cursos-Metrologia-y-Calibracion/10.DeterminaciondeIntervalosdeCalibracion.png"
import cursosMetro11 from "@/assets/images/cursos-Metrologia-y-Calibracion/11.DeclaraciondeConformidadbajoelEnfoqueISO17025.png"


//==========
// Calibracion
//===========

import cursosCalibra1 from "@/assets/images/cursos-Calibracion/1.CalibraciondeBalanzasClaseIyII.png";
import cursosCalibra2 from "@/assets/images/cursos-Calibracion/2.CalibraciondeBalanzasClaseIIIyIIII.png";
import cursosCalibra3 from "@/assets/images/cursos-Calibracion/3.CalibraciondePesasdePrecision.png";
import cursosCalibra4 from "@/assets/images/cursos-Calibracion/4.CalibraciondeMaterialVolumetricodeVidrioyPlastico.png";
import cursosCalibra5 from "@/assets/images/cursos-Calibracion/5.CalibraciondeMedidoresdepHyConductividad.png";
import cursosCalibra6 from "@/assets/images/cursos-Calibracion/6.CalibraciondeMediosIsotermos.png"
import cursosCalibra7 from "@/assets/images/cursos-Calibracion/7.CalibraciondeTermometrosDigitales.png"

//================
// Analisis Instrumental
//================

import cursosAnalisis1 from "@/assets/images/cursos-Analisis/GC.png"
import cursosAnalisis2 from "@/assets/images/cursos-Analisis/HPLC-banner.png"

//==========
// Normas
//===========

import cursosNorma1 from "@/assets/images/normas/1.InterpretaciondelaNormaISOIEC17025.png"

// import imgBalanzas1 from "@/assets/cursos/balanzas-clase-1-2.jpg";
// import imgIso17025 from "@/assets/cursos/iso-17025.jpg";

interface Curso {
  id: number;
  titulo: string;
  categoria: string;
  modalidad: "Sincrónico" | "Asincrónico";
  estado: "Por iniciar" | "En curso" | "Finalizado";
  fecha_inicio: string;
  duracion: string;
  descripcion: string;
  badge: string;
  imagen?: string;
  destacado?: boolean;
  imagenVertical?: boolean;
}

const cursosData: Curso[] = [
  // ================= METROLOGÍA Y CALIBRACIÓN (11) =================
  {
    id: 1,
    titulo: "Metrología Básica",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Comprende los principios fundamentales de medición, unidades, errores, trazabilidad y gestión metrológica para garantizar resultados confiables en laboratorios e industrias.",
    badge: "Nuevo curso",
    destacado: false,
    imagen: cursosMetro1,
    imagenVertical: false,
  },
  {
    id: 2,
    titulo: "Calibración y Trazabilidad Metrológica",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a interpretar certificados de calibración, gestionar la trazabilidad metrológica y asegurar la confiabilidad de los equipos de medición.",
    badge: "Nuevo curso",
    destacado: false,
    imagen: cursosMetro2,
  },
  {
    id: 3,
    titulo: "Aseguramiento Metrológico",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla programas de aseguramiento metrológico para optimizar el desempeño de los equipos, reducir riesgos y cumplir requisitos normativos.",
    badge: "Nuevo curso",
    destacado: false,
    imagen: cursosMetro3,
  },
  {
    id: 4,
    titulo: "Estadística Aplicada Bajo el Enfoque ISO/IEC 17025",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aplica conceptos estadísticos esenciales para el análisis de datos, control de procesos y cumplimiento de los requisitos técnicos de la norma ISO/IEC 17025.",
    badge: "Nuevo curso",
    destacado: false,
    imagen: cursosMetro4,
  },
  {
    id: 5,
    titulo: "Estimación de la Incertidumbre de Medida",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a estimar, evaluar y reportar la incertidumbre de medición utilizando la Guía GUM y métodos estadísticos reconocidos internacionalmente.",
    badge: "Más solicitado",
    destacado: false,
    imagen: cursosMetro5,
  },
  {
    id: 6,
    titulo: "Validación de Métodos de Calibración",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los criterios y herramientas para demostrar la confiabilidad, exactitud y aptitud de los métodos utilizados en procesos de calibración.",
    badge: "Nuevo curso",
    destacado: false,
    imagen: cursosMetro6,
  },
  {
    id: 7,
    titulo: "Aseguramiento de la Validez de los Resultados",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Implementa estrategias de seguimiento, análisis de tendencias y controles de calidad para garantizar resultados técnicamente válidos y confiables.",
    badge: "Nuevo curso",
    destacado: false,
    imagen: cursosMetro7,
  },
  {
    id: 8,
    titulo: "Metrología y Acreditación de un Laboratorio",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los principios de la metrología y su importancia en la acreditación de laboratorios, asegurando la trazabilidad, confiabilidad y competencia técnica de los resultados de medición.",
    badge: "Nuevo curso",
    destacado: false,
    imagen: cursosMetro8,
  },
  {
    id: 9,
    titulo: "Interpretación de Certificados de Calibración",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a analizar e interpretar los resultados contenidos en los certificados de calibración, verificando su validez y aplicación en la toma de decisiones.",
    badge: "Nuevo curso",
    imagen: cursosMetro9,
  },
  {
    id: 10,
    titulo: "Determinación de Intervalos de Calibración",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los criterios y metodologías para establecer y optimizar intervalos de calibración, asegurando la confiabilidad de los equipos de medición.",
    badge: "Nuevo curso",
    imagen: cursosMetro10,
  },
  {
    id: 11,
    titulo: "Declaración de Conformidad bajo el Enfoque ISO/IEC 17025",
    categoria: "Metrología y Calibración",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Comprende los criterios para emitir declaraciones de conformidad considerando reglas de decisión, riesgos asociados y los requisitos de la norma ISO/IEC 17025.",
    badge: "Nuevo curso",
    imagen: cursosMetro11,
  },

  // ================= CALIBRACIÓN DE EQUIPOS E INSTRUMENTOS (16) =================
  {
    id: 12,
    titulo: "Calibración de Balanzas Clase I y II",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende los procedimientos de calibración, evaluación de errores y estimación de incertidumbre en balanzas de alta precisión.",
    badge: "Nuevo curso",
    imagen: cursosCalibra1,
  },
  {
    id: 13,
    titulo: "Calibración de Balanzas Clase III y IIII",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla competencias para calibrar balanzas de uso industrial y comercial, garantizando resultados confiables y trazables.",
    badge: "Nuevo curso",
    imagen: cursosCalibra2,
  },
  {
    id: 14,
    titulo: "Calibración de Pesas de Precisión",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aplica métodos de calibración de masas patrón, asegurando la trazabilidad metrológica y el cumplimiento normativo.",
    badge: "Nuevo curso",
    imagen: cursosCalibra3,
  },
  {
    id: 15,
    titulo: "Calibración de Material Volumétrico de Vidrio y Plástico",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Realiza calibraciones de pipetas, buretas, probetas y matraces para garantizar mediciones volumétricas exactas.",
    badge: "Nuevo curso",
    imagen: cursosCalibra4,
  },
  {
    id: 16,
    titulo: "Calibración de Medidores de pH y Conductividad",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a calibrar instrumentos electroquímicos para asegurar mediciones precisas en laboratorios e industrias.",
    badge: "Nuevo curso",
    imagen: cursosCalibra5,
  },
  {
    id: 17,
    titulo: "Calibración de Medios Isotermos",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla procedimientos para la evaluación y calibración de baños termostáticos, incubadoras y otros medios isotermos.",
    badge: "Nuevo curso",
    imagen: cursosCalibra6,
  },
  {
    id: 18,
    titulo: "Calibración de Termómetros Digitales",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aplica técnicas de calibración de temperatura utilizando patrones de referencia y criterios metrológicos reconocidos.",
    badge: "Nuevo curso",
    imagen: cursosCalibra7,
  },
  {
    id: 19,
    titulo: "Calibración de Termohigrómetros",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Verifica y calibra instrumentos de medición de temperatura y humedad para asegurar resultados confiables.",
    badge: "Nuevo curso",
  },
  {
    id: 20,
    titulo: "Calibración de Instrumentos de Medición de Presión Relativa",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a calibrar manómetros y otros instrumentos de presión utilizando patrones trazables y métodos estandarizados.",
    badge: "Nuevo curso",
  },
  {
    id: 21,
    titulo: "Calibración de Tamices",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Realiza la verificación dimensional y calibración de tamices para garantizar la confiabilidad en análisis granulométricos.",
    badge: "Nuevo curso",
  },
  {
    id: 22,
    titulo: "Calibración de Multímetros Digitales",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla competencias para calibrar instrumentos eléctricos de medición de voltaje, corriente y resistencia.",
    badge: "Nuevo curso",
  },
  {
    id: 23,
    titulo: "Calibración de Pie de Rey",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aplica procedimientos de calibración y evaluación metrológica de calibradores vernier utilizados en control dimensional.",
    badge: "Nuevo curso",
  },
  {
    id: 24,
    titulo: "Calibración de Micrómetros",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a verificar y calibrar micrómetros para garantizar mediciones dimensionales precisas.",
    badge: "Nuevo curso",
  },
  {
    id: 25,
    titulo: "Calibración de Reglas",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Realiza la calibración de reglas graduadas y otros instrumentos lineales bajo criterios metrológicos establecidos.",
    badge: "Nuevo curso",
  },
  {
    id: 26,
    titulo: "Calibración de Comparadores",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla procedimientos para la calibración de comparadores de carátula y otros instrumentos de medición por desplazamiento.",
    badge: "Nuevo curso",
  },
  {
    id: 27,
    titulo: "Calibración de Torquímetros",
    categoria: "Calibración de Equipos e Instrumentos",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a calibrar instrumentos de medición de torque, asegurando exactitud y trazabilidad en aplicaciones industriales.",
    badge: "Nuevo curso",
  },

  // ================= GESTIÓN DE LABORATORIOS DE ENSAYO (7) =================
  {
    id: 28,
    titulo: "Buenas Prácticas de Laboratorio",
    categoria: "Gestión de Laboratorios de Ensayo",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los principios y procedimientos que aseguran la calidad, integridad y confiabilidad de las actividades desarrolladas en el laboratorio.",
    badge: "Nuevo curso",
  },
  {
    id: 29,
    titulo: "Estadística Aplicada a Laboratorios de Ensayo",
    categoria: "Gestión de Laboratorios de Ensayo",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aplica herramientas estadísticas para el análisis de datos, evaluación del desempeño y control de calidad en laboratorios de ensayo.",
    badge: "Nuevo curso",
  },
  {
    id: 30,
    titulo: "Validación de Métodos de Ensayo",
    categoria: "Gestión de Laboratorios de Ensayo",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla competencias para demostrar que los métodos de ensayo son aptos para su propósito y generan resultados técnicamente confiables.",
    badge: "Nuevo curso",
  },
  {
    id: 31,
    titulo: "Estimación de la Incertidumbre de Métodos de Ensayo",
    categoria: "Gestión de Laboratorios de Ensayo",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a identificar, evaluar y expresar la incertidumbre asociada a los resultados de ensayo conforme a criterios internacionales.",
    badge: "Nuevo curso",
  },
  {
    id: 32,
    titulo: "Aseguramiento de la Validez de los Resultados",
    categoria: "Gestión de Laboratorios de Ensayo",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Implementa actividades de control de calidad y monitoreo continuo para garantizar la confiabilidad y validez de los resultados emitidos.",
    badge: "Nuevo curso",
  },
  {
    id: 33,
    titulo: "Gestión de No Conformidades y Acciones Correctivas",
    categoria: "Gestión de Laboratorios de Ensayo",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla herramientas para identificar causas, gestionar no conformidades e implementar acciones correctivas eficaces orientadas a la mejora continua.",
    badge: "Nuevo curso",
  },
  {
    id: 34,
    titulo: "Formación de Auditor Interno",
    categoria: "Gestión de Laboratorios de Ensayo",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Adquiere las competencias necesarias para planificar, ejecutar y reportar auditorías internas que contribuyan a la mejora del sistema de gestión.",
    badge: "Más solicitado",
  },

  // ================= ANÁLISIS INSTRUMENTAL (7) =================
  {
    id: 35,
    titulo: "Espectrofotometría Ultravioleta – Visible (UV – VIS)",
    categoria: "Análisis Instrumental",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende los fundamentos y aplicaciones de la espectrofotometría ultravioleta-visible para análisis cuantitativos y control de calidad.",
    badge: "Nuevo curso",
  },
  {
    id: 36,
    titulo: "Espectrofotometría Infrarroja por Transformada de Fourier (FTIR)",
    categoria: "Análisis Instrumental",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende los principios y aplicaciones de la técnica FTIR para la identificación y caracterización de compuestos químicos mediante el análisis de espectros infrarrojos.",
    badge: "Nuevo curso",
  },
  {
    id: 37,
    titulo: "Espectrometría de Emisión Óptica con Plasma Acoplado Inductivamente (ICP-OES)",
    categoria: "Análisis Instrumental",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Domina el análisis multielemental por plasma acoplado inductivamente, optimizando sensibilidad, exactitud y rapidez en laboratorios analíticos.",
    badge: "Nuevo curso",
  },
  {
    id: 38,
    titulo: "Espectrometría de Masas con Plasma Acoplado Inductivamente (ICP-MS)",
    categoria: "Análisis Instrumental",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla competencias en análisis de trazas y ultratrazas utilizando espectrometría de masas con plasma acoplado inductivamente.",
    badge: "Nuevo curso",
  },
  {
    id: 39,
    titulo: "Cromatografía de Gases (GC)",
    categoria: "Análisis Instrumental",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Comprende los principios de separación, identificación y cuantificación de compuestos volátiles mediante cromatografía de gases.",
    badge: "Nuevo curso",
    imagen: cursosAnalisis1,
  },
  {
    id: 40,
    titulo: "Cromatografía Líquida de Alta Eficiencia (HPLC)",
    categoria: "Análisis Instrumental",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a separar, identificar y cuantificar compuestos en muestras complejas mediante cromatografía líquida de alta eficiencia.",
    badge: "Más solicitado",
    destacado: true,
    imagen: cursosAnalisis2,
    imagenVertical: true,
  },
  {
    id: 41,
    titulo: "Análisis de Carbono Orgánico Total (TOC)",
    categoria: "Análisis Instrumental",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los fundamentos del análisis TOC para la determinación de materia orgánica en muestras de agua, productos farmacéuticos y procesos industriales, garantizando un adecuado control de calidad.",
    badge: "Nuevo curso",
  },

  // ================= ENSAYOS QUÍMICOS Y AMBIENTALES (10) =================
  {
    id: 42,
    titulo: "Aceites y Grasas",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende la determinación de aceites y grasas en muestras ambientales mediante métodos normalizados para el monitoreo y control de la contaminación.",
    badge: "Nuevo curso",
  },
  {
    id: 43,
    titulo: "Sólidos Totales Disueltos (STD)",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla competencias para la cuantificación de sólidos disueltos en agua, evaluando su calidad y cumplimiento normativo.",
    badge: "Nuevo curso",
  },
  {
    id: 44,
    titulo: "Sólidos Suspendidos Totales (SST)",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aplica técnicas analíticas para determinar sólidos suspendidos en muestras de agua y aguas residuales.",
    badge: "Nuevo curso",
  },
  {
    id: 45,
    titulo: "Demanda Química de Oxígeno (DQO)",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende a evaluar la carga contaminante de muestras acuosas mediante la determinación de la demanda química de oxígeno.",
    badge: "Nuevo curso",
  },
  {
    id: 46,
    titulo: "Demanda Bioquímica de Oxígeno (DBO)",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Determina la materia orgánica biodegradable presente en el agua utilizando métodos estandarizados de análisis DBO.",
    badge: "Nuevo curso",
  },
  {
    id: 47,
    titulo: "Material Particulado PM10",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los procedimientos de muestreo y análisis de partículas inhalables PM10 para la evaluación de la calidad del aire.",
    badge: "Nuevo curso",
  },
  {
    id: 48,
    titulo: "Material Particulado PM2.5",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende técnicas de monitoreo y determinación de partículas finas PM2.5, fundamentales para estudios ambientales y de salud pública.",
    badge: "Nuevo curso",
  },
  {
    id: 49,
    titulo: "Ruido Ambiental",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Desarrolla competencias para realizar mediciones de ruido ambiental, interpretar los resultados y evaluar el cumplimiento de la normativa vigente, contribuyendo al monitoreo ambiental y la gestión de la contaminación acústica.",
    badge: "Nuevo curso",
  },
  {
    id: 50,
    titulo: "Partículas Respirables (NIOSH 0600)",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende los fundamentos del método NIOSH 0600 para la determinación de partículas respirables en ambientes ocupacionales, contribuyendo a la evaluación de la exposición de los trabajadores.",
    badge: "Nuevo curso",
  },
  {
    id: 51,
    titulo: "Partículas Inhalables o Totales (NIOSH 0500)",
    categoria: "Ensayos Químicos y Ambientales",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce la aplicación del método NIOSH 0500 para la determinación de partículas totales en el aire, permitiendo evaluar la calidad del ambiente laboral y el cumplimiento de requisitos de higiene ocupacional.",
    badge: "Nuevo curso",
  },

  // ================= NORMAS ISO E ISO/IEC (10) =================
  {
    id: 52,
    titulo: "Interpretación de la Norma ISO/IEC 17025",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Comprende los requisitos de competencia para laboratorios de ensayo y calibración, facilitando su implementación, acreditación y cumplimiento eficaz.",
    badge: "Más solicitado",
    destacado: true,
    imagen: cursosNorma1,
    imagenVertical: true
  },
  {
    id: 53,
    titulo: "Interpretación de la Norma ISO/IEC 17020",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los requisitos aplicables a organismos de inspección para garantizar la competencia, imparcialidad y consistencia en la realización de actividades de inspección.",
    badge: "Nuevo curso",
  },
  {
    id: 54,
    titulo: "Interpretación de la Norma ISO/IEC 17043",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende los requisitos para la organización y gestión de ensayos de aptitud, asegurando la calidad, confiabilidad y competencia en la evaluación del desempeño de los laboratorios.",
    badge: "Nuevo curso",
  },
  {
    id: 55,
    titulo: "Interpretación de la Norma ISO/IEC 17034",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende los requisitos para la producción de materiales de referencia, asegurando la competencia técnica, la trazabilidad metrológica y la confiabilidad de los materiales producidos.",
    badge: "Nuevo curso",
  },
  {
    id: 56,
    titulo: "Interpretación de la Norma ISO 15189",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Comprende los requisitos de calidad y competencia aplicables a laboratorios clínicos, fortaleciendo la confiabilidad de los resultados y el cumplimiento de los criterios de acreditación.",
    badge: "Nuevo curso",
  },
  {
    id: 57,
    titulo: "ISO 9001 – Sistema de Gestión de la Calidad",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los requisitos de la norma ISO 9001 para implementar, mantener y mejorar un sistema de gestión de la calidad orientado a la satisfacción del cliente, la mejora continua y la eficiencia de los procesos organizacionales.",
    badge: "Nuevo curso",
  },
  {
    id: 58,
    titulo: "ISO 14001 – Sistema de Gestión Ambiental",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende los requisitos de la norma ISO 14001 para gestionar los aspectos ambientales de una organización, promoviendo la protección del medio ambiente, el cumplimiento legal y la mejora continua del desempeño ambiental.",
    badge: "Nuevo curso",
  },
  {
    id: 59,
    titulo: "ISO 45001 – Sistema de Gestión de la Seguridad y Salud en el Trabajo",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Comprende los requisitos de la norma ISO 45001 para identificar peligros, gestionar riesgos y mejorar las condiciones de seguridad y salud en el trabajo, contribuyendo a la protección de los trabajadores y al desempeño organizacional.",
    badge: "Nuevo curso",
  },
  {
    id: 60,
    titulo: "ISO 19011 – Directrices para la Auditoría de Sistemas de Gestión",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Aprende las directrices para planificar, ejecutar y reportar auditorías internas y externas de sistemas de gestión, fortaleciendo las competencias de los auditores y la mejora continua de las organizaciones.",
    badge: "Nuevo curso",
  },
  {
    id: 61,
    titulo: "ISO 31000 – Gestión del Riesgo",
    categoria: "Normas ISO e ISO/IEC",
    modalidad: "Asincrónico",
    estado: "Por iniciar",
    fecha_inicio: "2026-04-25",
    duracion: "4 semanas",
    descripcion: "Conoce los principios y directrices de la gestión del riesgo para identificar, evaluar y tratar riesgos que puedan afectar el logro de los objetivos de una organización.",
    badge: "Nuevo curso",
  },
];

const estadoColors: Record<string, { bg: string; text: string; border: string }> = {
  "Por iniciar": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  "En curso": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  "Finalizado": { bg: "bg-gray-50", text: "text-gray-500", border: "border-gray-200" },
};

const estadoAccent: Record<string, string> = {
  "Por iniciar": "border-l-emerald-500",
  "En curso": "border-l-blue-500",
  "Finalizado": "border-l-gray-400",
};

const badgeConfig: Record<string, { icon: React.ElementType; className: string }> = {
  "Próximo inicio": { icon: Flame, className: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  "Más solicitado": { icon: Sparkles, className: "bg-amber-100 text-amber-700 border-amber-200" },
  "Nuevo curso": { icon: GraduationCap, className: "bg-primary/10 text-primary border-primary/20" },
  "Últimos cupos": { icon: Timer, className: "bg-red-100 text-red-700 border-red-200" },
  "Curso finalizado": { icon: BookOpen, className: "bg-gray-100 text-gray-500 border-gray-200" },
};

const allEstados = ["Por iniciar", "En curso", "Finalizado"] as const;
const allModalidades = ["Sincrónico", "Asincrónico"] as const;
const allCategorias = [...new Set(cursosData.map((c) => c.categoria))];

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });
};

const estadoOrder: Record<string, number> = { "En curso": 0, "Por iniciar": 1, "Finalizado": 2 };
const CURSOS_POR_PAGINA = 6;

// Dropdown filter component
const DropdownFilter = ({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string | null;
  onChange: (v: string | null) => void;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 ${
          value
            ? "bg-primary text-primary-foreground border-primary shadow-sm"
            : "bg-card text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"
        }`}
      >
        {value || label}
        {value ? (
          <X
            className="w-3.5 h-3.5 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onChange(null);
            }}
          />
        ) : (
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
        )}
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded-xl shadow-lg z-20 min-w-[220px] py-1 animate-in fade-in-0 zoom-in-95 duration-150">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                onChange(value === opt ? null : opt);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                value === opt ? "bg-primary/10 text-primary font-medium" : "text-foreground hover:bg-muted"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const CursosCatalogo = () => {
  const [filtroEstado, setFiltroEstado] = useState<string | null>(null);
  const [filtroModalidad, setFiltroModalidad] = useState<string | null>(null);
  const [filtroCategoria, setFiltroCategoria] = useState<string | null>(null);
  const [paginaActual, setPaginaActual] = useState(1);

  const topRef = useRef<HTMLDivElement>(null);

  const cursosFiltrados = useMemo(() => {
    return cursosData
      .filter((c) => {
        if (filtroEstado && c.estado !== filtroEstado) return false;
        if (filtroModalidad && c.modalidad !== filtroModalidad) return false;
        if (filtroCategoria && c.categoria !== filtroCategoria) return false;
        return true;
      })
      .sort((a, b) => {
        // Primero los marcados con destacado: true
        const destacadoDiff = Number(Boolean(b.destacado)) - Number(Boolean(a.destacado));
        if (destacadoDiff !== 0) return destacadoDiff;

        // Luego por estado
        const orderDiff = estadoOrder[a.estado] - estadoOrder[b.estado];
        if (orderDiff !== 0) return orderDiff;

        // Finalmente por fecha de inicio
        return new Date(a.fecha_inicio).getTime() - new Date(b.fecha_inicio).getTime();
      });
  }, [filtroEstado, filtroModalidad, filtroCategoria]);

  // Reinicia a la página 1 cada vez que cambian los filtros
  useEffect(() => {
    setPaginaActual(1);
  }, [filtroEstado, filtroModalidad, filtroCategoria]);

  const totalPaginas = Math.ceil(cursosFiltrados.length / CURSOS_POR_PAGINA);
  const indiceInicio = (paginaActual - 1) * CURSOS_POR_PAGINA;
  const indiceFin = indiceInicio + CURSOS_POR_PAGINA;
  const cursosPaginados = cursosFiltrados.slice(indiceInicio, indiceFin);

  const irAPagina = (nuevaPagina: number) => {
    if (nuevaPagina < 1 || nuevaPagina > totalPaginas) return;
    setPaginaActual(nuevaPagina);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const hasFilters = filtroEstado || filtroModalidad || filtroCategoria;

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Filtros compactos */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <Filter className="w-4 h-4 text-primary" />
        <DropdownFilter label="Estado" options={[...allEstados]} value={filtroEstado} onChange={setFiltroEstado} />
        <DropdownFilter label="Modalidad" options={[...allModalidades]} value={filtroModalidad} onChange={setFiltroModalidad} />
        <DropdownFilter label="Categoría" options={allCategorias} value={filtroCategoria} onChange={setFiltroCategoria} />
        {hasFilters && (
          <button
            onClick={() => {
              setFiltroEstado(null);
              setFiltroModalidad(null);
              setFiltroCategoria(null);
            }}
            className="text-sm text-accent hover:underline font-medium ml-1"
          >
            Limpiar
          </button>
        )}
        <span className="text-muted-foreground text-sm ml-auto">
          {cursosFiltrados.length === 0
            ? "0 cursos"
            : `Mostrando ${indiceInicio + 1}–${Math.min(indiceFin, cursosFiltrados.length)} de ${cursosFiltrados.length} cursos`}
        </span>
      </div>

      {/* Grid de cursos */}
      {cursosFiltrados.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-2xl border border-border">
          <BookOpen className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
          <p className="text-muted-foreground text-lg">No se encontraron cursos con los filtros seleccionados.</p>
          <button
            onClick={() => {
              setFiltroEstado(null);
              setFiltroModalidad(null);
              setFiltroCategoria(null);
            }}
            className="mt-4 text-accent font-medium hover:underline"
          >
            Ver todos los cursos
          </button>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 gap-6">
            {cursosPaginados.map((curso) => {
              const colors = estadoColors[curso.estado];
              const accent = estadoAccent[curso.estado];
              const badgeCfg = badgeConfig[curso.badge] || badgeConfig["Nuevo curso"];
              const BadgeIcon = badgeCfg.icon;
              const isFinished = curso.estado === "Finalizado";

              return (
                <div
                  key={curso.id}
                  className={`group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 border-l-4 ${accent} flex flex-col ${isFinished ? "opacity-75" : ""}`}
                >
{curso.imagen && (
  <div
    className={`w-full overflow-hidden bg-white flex items-center justify-center ${
      curso.imagenVertical
        ? "w-full h-full object-contain"
        : "h-auto"
    }`}
  >
    <img
      src={curso.imagen}
      alt={curso.titulo}
      loading="lazy"
      className={`${
        curso.imagenVertical
          ? "w-full h-full object-contain"
          : "w-full h-auto object-contain"
      }`}
    />
  </div>
)}

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className={`${badgeCfg.className} border gap-1.5 text-xs font-semibold`}>
                        <BadgeIcon className="w-3.5 h-3.5" />
                        {curso.badge}
                      </Badge>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
                        {curso.estado}
                      </span>
                    </div>
                    <h4 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors leading-tight">
                      {curso.titulo}
                    </h4>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{curso.descripcion}</p>
                    <div className="grid grid-cols-2 gap-3 mb-5 mt-auto">
                      {/* <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 text-primary/70 flex-shrink-0" />
                        <span>{formatDate(curso.fecha_inicio)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-primary/70 flex-shrink-0" />
                        <span>{curso.duracion}</span>
                      </div> */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Monitor className="w-4 h-4 text-primary/70 flex-shrink-0" />
                        <span>{curso.modalidad}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <BookOpen className="w-4 h-4 text-primary/70 flex-shrink-0" />
                        <span>{curso.categoria}</span>
                      </div>
                    </div>
                    <Link to="https://wa.me/51906993769" target="_blank" rel="noopener noreferrer">
                      <Button
                        className={`w-full rounded-xl h-11 font-medium ${
                          isFinished
                            ? "bg-muted text-muted-foreground hover:bg-muted/80"
                            : "bg-primary hover:bg-primary/90 text-primary-foreground"
                        }`}
                      >
                        {isFinished ? "Ver información" : "Solicitar información"}
                        <ArrowUpRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controles de paginación */}
          {totalPaginas > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
              <Button
                variant="outline"
                size="sm"
                onClick={() => irAPagina(paginaActual - 1)}
                disabled={paginaActual === 1}
                className="rounded-xl gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </Button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    onClick={() => irAPagina(num)}
                    className={`w-9 h-9 rounded-xl text-sm font-medium transition-colors ${
                      paginaActual === num
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-card text-foreground border border-border hover:border-primary/40 hover:bg-muted"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => irAPagina(paginaActual + 1)}
                disabled={paginaActual === totalPaginas}
                className="rounded-xl gap-1"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CursosCatalogo;