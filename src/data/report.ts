export interface Section {
  id: string;
  title: string;
  content: string;
  subsections?: { title: string; content: string }[];
  type?: 'text' | 'plan' | 'legal' | 'model';
}

export const REPORT_DATA: Section[] = [
  {
    id: "introduccion",
    title: "Introducción e Idea Central",
    type: "text",
    content: "La referencia de Navarra confirma que sí es posible que una administración pública aborde una integración/equiparación del puesto de Auxiliar Administrativo al de Administrativo mediante acuerdo sindical. La estrategia recomendada para SACYL no debe ser una petición de conversión automática, sino denunciar un desajuste funcional estructural."
  },
  {
    id: "navarra",
    title: "El Precedente de Navarra",
    type: "text",
    content: "Navarra no negó la diferencia formal entre categorías; admitió que, en la práctica, existía una identidad funcional relevante. El proceso fue escalonado: complemento transitorio (2018), incremento (2019) y encuadramiento final (2020)."
  },
  {
    id: "sacyl",
    title: "Implicaciones para SACYL",
    type: "text",
    content: "En SACYL, la Administración mantiene separadas las categorías pero utiliza plazas C2 para cubrir necesidades C1. El obstáculo no es legal, sino la falta de fuerza sindical y técnica suficiente para obligar al reconocimiento del problema."
  },
  {
    id: "diferencias",
    title: "Diferencias Jurídicas (Ley 2/2007)",
    type: "legal",
    content: "Comparativa de funciones entre Administrativo y Auxiliar basada en el Anexo de la Ley 2/2007.",
    subsections: [
      {
        title: "Administrativo (C1)",
        content: "Tareas de trámite y colaboración. Desarrollo de actividad administrativa estable. Implica intervención en el curso/tramitación del trabajo."
      },
      {
        title: "Auxiliar Administrativo (C2)",
        content: "Tareas de apoyo. Realización operativa de soporte. Uso de informática no excluye que la función sea auxiliar."
      }
    ]
  },
  {
    id: "plan-90-dias",
    title: "Plan Sindical de 90 Días",
    type: "plan",
    content: "Hoja de ruta para convertir una queja en un conflicto colectivo negociable.",
    subsections: [
      { title: "Fase 1 (Días 1-15)", content: "Nombrar equipo de referencia, fijar tesis única y preparar materiales de recogida de funciones." },
      { title: "Fase 2 (Días 16-35)", content: "Recogida estructurada de información. Detectar casos sólidos y servicios críticos." },
      { title: "Fase 3 (Días 36-50)", content: "Construir colectivo. Reuniones sectoriales y manifiesto breve." },
      { title: "Fase 4 (Días 51-65)", content: "Convertir en conflicto formal. Informe de hallazgos y registro oficial." },
      { title: "Fase 5 (Días 66-80)", content: "Presión pública controlada. Difusión externa y reuniones políticas." },
      { title: "Fase 6 (Días 81-90)", content: "Decisión de escalada: Vía técnica, enfriamiento o negación frontal." }
    ]
  },
  {
    id: "modelo-reclamacion",
    title: "Modelo de Reclamación Individual",
    type: "model",
    content: "Texto base para la solicitud administrativa ante la Gerencia Regional de Salud.",
    subsections: [
      { title: "Pretensión Principal", content: "Reconocimiento de funciones de Administrativo/a por encima de la categoría de adscripción." },
      { title: "Pretensión Económica", content: "Abono de las diferencias retributivas legales procedentes." }
    ]
  }
];
