export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface DialogueTurn {
  readonly id: string;
  readonly speaker: 'Tú' | 'ALMA';
  readonly message: string;
  readonly stageLabel: string;
}

export interface ShortcutActionStep {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly pattern: 'short' | 'long';
}

export interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly iconName: 'mic' | 'sparkles' | 'smartphone';
}

export interface PossibilityIdea {
  readonly id: string;
  readonly title: string;
  readonly prompt: string;
  readonly capability: string;
  readonly iconName:
    | 'flashlight'
    | 'camera'
    | 'timer'
    | 'receipt'
    | 'battery'
    | 'qrcode';
}

export interface AccessibilityPillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Demostración', href: '#demostracion' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Posibilidades', href: '#posibilidades' },
  { label: 'Compatibilidad', href: '#compatibilidad' },
  { label: 'Accesibilidad', href: '#accesibilidad' },
];

export const HERO_CONTENT = {
  brand: 'ALMA',
  tagline: 'Vibe Coding for your iPhone.',
  title: 'Si puedes decirlo, puedes crearlo.',
  subtitle:
    'Transforma tu voz en herramientas reales para tu iPhone. Sin código. Sin Apple Intelligence. Sin cambiar de teléfono.',
  primaryCta: {
    label: 'Ver demostración conceptual',
    href: '#demostracion',
  },
  secondaryCta: {
    label: 'Cómo funciona',
    href: '#como-funciona',
  },
  visualCaption:
    'De tu voz a un Atajo nativo listo para autorizar y ejecutar en tu iPhone.',
  spokenExample: '«Crea una señal SOS con mi linterna»',
  shortcutPreviewTitle: 'Señal SOS',
  shortcutPreviewMeta: 'Atajo de Apple · 3 acciones de linterna',
} as const;

export const SOS_DEMO_CONTENT = {
  badge: 'Demostración conceptual',
  title: 'Una conversación basta para dar forma a una herramienta',
  description:
    'Así se vería y se escucharía crear un Atajo personalizado con ALMA: describes lo que necesitas, revisas con claridad qué hará y decides si quieres instalarlo.',
  shortcutName: 'Señal SOS',
  shortcutSubtitle: 'Atajo nativo generado a partir de tu solicitud',
  shortcutExplanation:
    'Emitirá tres destellos cortos, tres largos y tres cortos con la linterna de tu iPhone.',
  postInstallNote:
    'Una vez instalado, funcionará de forma independiente y la experiencia prevista permitiría pedir «Ejecuta mi señal SOS».',
  scopeNote:
    'Escena ilustrativa de la experiencia propuesta. La activación por voz, la generación de archivos .shortcut, su firma y la importación forman parte de las siguientes etapas del proyecto.',
} as const;

export const SOS_DIALOGUE: readonly DialogueTurn[] = [
  {
    id: 'turn-1',
    speaker: 'Tú',
    message: 'Oye Alma.',
    stageLabel: 'Activación por voz',
  },
  {
    id: 'turn-2',
    speaker: 'ALMA',
    message: '¿Qué necesitas hacer?',
    stageLabel: 'Escucha activa',
  },
  {
    id: 'turn-3',
    speaker: 'Tú',
    message: 'Crea una señal SOS con mi linterna.',
    stageLabel: 'Solicitud cotidiana',
  },
  {
    id: 'turn-4',
    speaker: 'ALMA',
    message:
      'He preparado una herramienta llamada Señal SOS. Emitirá tres destellos cortos, tres largos y tres cortos. ¿Quieres instalarla?',
    stageLabel: 'Explicación y confirmación antes de instalar',
  },
];

export const SOS_SHORTCUT_STEPS: readonly ShortcutActionStep[] = [
  {
    id: 'sos-1',
    label: 'Repetir 3 veces · Destello corto',
    detail: 'Encender linterna 0,3 s y pausar',
    pattern: 'short',
  },
  {
    id: 'sos-2',
    label: 'Repetir 3 veces · Destello largo',
    detail: 'Encender linterna 0,9 s y pausar',
    pattern: 'long',
  },
  {
    id: 'sos-3',
    label: 'Repetir 3 veces · Destello corto',
    detail: 'Encender linterna 0,3 s y finalizar',
    pattern: 'short',
  },
];

export const HOW_IT_WORKS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Habla.',
    description: 'Describe lo que necesitas con tus propias palabras, por voz o por escrito.',
    iconName: 'mic',
  },
  {
    number: '02',
    title: 'Crea.',
    description:
      'ALMA prepara una herramienta y te explica qué hará antes de que decidas instalarla y autorizarla.',
    iconName: 'sparkles',
  },
  {
    number: '03',
    title: 'Utiliza.',
    description:
      'Ejecuta el Atajo instalado desde tu iPhone cuando lo necesites. La herramienta está pensada para funcionar de forma independiente una vez instalada.',
    iconName: 'smartphone',
  },
];

export const POSSIBILITIES_IDEAS: readonly PossibilityIdea[] = [
  {
    id: 'sos',
    title: 'Señal SOS',
    prompt: '«Crea una señal SOS con mi linterna».',
    capability: 'Linterna',
    iconName: 'flashlight',
  },
  {
    id: 'ropa',
    title: 'Reconocimiento de ropa',
    prompt: '«Dime de qué color es la prenda que enfoco con la cámara».',
    capability: 'Cámara y voz',
    iconName: 'camera',
  },
  {
    id: 'temporizador',
    title: 'Temporizador personalizado',
    prompt: '«Crea un temporizador de estudio de 25 minutos con descansos de 5».',
    capability: 'Reloj y alertas',
    iconName: 'timer',
  },
  {
    id: 'gastos',
    title: 'Registro de gastos',
    prompt: '«Crea una herramienta para registrar por voz cuánto gasté y en qué».',
    capability: 'Dictado y notas',
    iconName: 'receipt',
  },
  {
    id: 'bateria',
    title: 'Asistente de batería',
    prompt:
      '«Cuando ejecute la herramienta, activa el ahorro de energía si tengo menos del 30 % de batería».',
    capability: 'Estado del dispositivo',
    iconName: 'battery',
  },
  {
    id: 'qr',
    title: 'Generador QR',
    prompt: '«Convierte el texto que te dicte en un código QR».',
    capability: 'Dictado y QR',
    iconName: 'qrcode',
  },
];

export const COMPATIBILITY_CONTENT = {
  eyebrow: 'Compatibilidad',
  title: 'Tu teléfono todavía tiene mucho que ofrecer.',
  quote: 'Accessibility shouldn’t require an upgrade.',
  lead: 'ALMA busca ampliar lo que puedes hacer con un iPhone sin Apple Intelligence, como el iPhone 12, sin exigir un cambio de equipo.',
  deviceHighlight: {
    label: 'Dispositivo objetivo de referencia',
    device: 'iPhone 12',
    detail: 'Atajos nativos con las capacidades que ya incluye tu iPhone: linterna, cámara, micrófono y sistema.',
  },
  points: [
    {
      title: 'Sin Apple Intelligence',
      detail:
        'La interpretación de cada solicitud se apoyará en IA externa para no dejar fuera a millones de dispositivos anteriores.',
    },
    {
      title: 'Atajos nativos, bajo tu control',
      detail:
        'Cada herramienta se instala con tu autorización explícita y está pensada para ejecutarse de manera independiente.',
    },
    {
      title: 'Validación en dispositivos reales',
      detail:
        'La compatibilidad final dependerá de las acciones disponibles, los permisos y la versión de iOS, y se comprobará en equipos reales.',
    },
  ],
} as const;

export const ACCESSIBILITY_CONTENT = {
  eyebrow: 'Inclusión y autonomía',
  statement:
    'La verdadera accesibilidad no consiste solamente en poder utilizar tecnología, sino también en poder crearla.',
  description:
    'La experiencia de ALMA se concibe principalmente para la voz, con una vía escrita y con la autonomía de las personas ciegas o con baja visión como prioridad de diseño.',
  detail:
    'Para una persona ciega o con baja visión, eso implica poder describir lo que necesita, entender qué acciones propone ALMA y decidir si quiere instalar la herramienta sin depender de una interfaz visual.',
  pillars: [
    {
      id: 'describe',
      title: 'Describir sin barreras',
      description:
        'Comienza por la voz o por escrito, sin arrastrar bloques visuales ni memorizar nombres técnicos de acciones.',
    },
    {
      id: 'understand',
      title: 'Comprender antes de autorizar',
      description:
        'ALMA explica en lenguaje claro qué hará exactamente cada herramienta antes de instalarla en el iPhone.',
    },
    {
      id: 'autonomy',
      title: 'Crear con autonomía propia',
      description:
        'Adaptar el teléfono a necesidades cotidianas reales sin depender de terceros ni de una pantalla visual compleja.',
    },
  ] satisfies readonly AccessibilityPillar[],
} as const;

export const CLOSING_CONTENT = {
  brand: 'ALMA.',
  motto: 'Your voice. Your needs. Your technology.',
  spanishMotto: 'Si puedes decirlo, puedes crearlo.',
  statusNote:
    'Proyecto en fase de definición · Presentación de visión y demostración conceptual.',
} as const;
