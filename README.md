# ALMA

**If you can say it, you can build it.**  
**Si puedes decirlo, puedes crearlo.**

ALMA es un proyecto para crear herramientas nativas de iPhone con la voz o por escrito. La idea es que puedas describir lo que necesitas y recibir un Atajo de Apple que puedas instalar, autorizar y volver a usar. La meta es que cualquier persona pueda hacerlo sin programar, sin Apple Intelligence y con el iPhone que ya tiene.

*Vibe Coding for your iPhone.*

## Por qué existe ALMA

Un iPhone ya tiene una linterna, una cámara, un micrófono y muchas otras capacidades que puedes combinar con Atajos. Crear un atajo personalizado, sin embargo, suele exigir que sepas cómo ordenar acciones y manejar variables, condiciones o bucles. Para quienes tienen un iPhone sin Apple Intelligence, las funciones que dependen de ella quedan fuera de alcance.

ALMA propone empezar por una necesidad cotidiana. Imagina que dices «crea una herramienta que convierta lo que dicte en un código QR». La IA interpretaría la solicitud y la traduciría en un programa ejecutable. Así, cada persona podría crear y adaptar sus propias herramientas según lo que necesite.

ALMA se dirige a cualquier persona que use un iPhone, tenga o no conocimientos técnicos. La experiencia se concibe principalmente para la voz, con una vía escrita y con la autonomía de las personas ciegas o con baja visión como prioridad de diseño.

## La experiencia que queremos construir

1. **Habla.** Describe lo que necesitas con tus propias palabras.
2. **Crea.** ALMA prepara una herramienta y te explica qué hará antes de que decidas instalarla y autorizarla.
3. **Utiliza.** Ejecuta el Atajo instalado desde tu iPhone cuando lo necesites. La herramienta está pensada para funcionar de forma independiente una vez instalada.

### Ejemplo conceptual de creación por voz

> **Tú** — Oye Alma.  
> **ALMA** — ¿Qué necesitas hacer?  
> **Tú** — Crea una señal SOS con mi linterna.  
> **ALMA** — He preparado una herramienta llamada Señal SOS. Emitirá tres destellos cortos, tres largos y tres cortos. ¿Quieres instalarla?

Después de instalarla, la experiencia prevista permitiría pedir «Ejecuta mi señal SOS». Una biblioteca personal permitirá consultar, ejecutar, modificar y gestionar las herramientas creadas. La activación por voz, la instalación y la ejecución forman parte de la experiencia propuesta y se validarán en fases posteriores.

## Posibilidades infinitas

Estas ideas ilustran lo que una persona podría pedirle a ALMA. El objetivo es poder crear herramientas nuevas a partir de una descripción propia.

| Idea | Ejemplo de solicitud |
| --- | --- |
| Señal SOS | «Crea una señal SOS con mi linterna». |
| Reconocimiento de ropa | «Dime de qué color es la prenda que enfoco con la cámara». |
| Temporizador personalizado | «Crea un temporizador de estudio de 25 minutos con descansos de 5». |
| Registro de gastos | «Crea una herramienta para registrar por voz cuánto gasté y en qué». |
| Asistente de batería | «Cuando ejecute la herramienta, activa el ahorro de energía si tengo menos del 30 % de batería». |
| Generador QR | «Convierte el texto que te dicte en un código QR». |

## Compatibilidad e inclusión

**Tu teléfono todavía tiene mucho que ofrecer.**

ALMA busca ampliar lo que puedes hacer con un iPhone sin Apple Intelligence, como el iPhone 12, sin exigir un cambio de equipo. El iPhone 12 es un dispositivo objetivo. La compatibilidad de las herramientas dependerá de las acciones disponibles, los permisos y la versión de iOS, y se comprobará en dispositivos reales.

*Accessibility shouldn't require an upgrade.*

**La verdadera accesibilidad no consiste solamente en poder utilizar tecnología, sino también en poder crearla.** Para una persona ciega o con baja visión, eso implica poder describir lo que necesita, entender qué acciones propone ALMA y decidir si quiere instalar la herramienta sin depender de una interfaz visual.

## Estado del proyecto

El proyecto está en fase de definición. El siguiente entregable es una landing estática que presenta la visión y muestra una demostración conceptual. La creación de herramientas, la biblioteca personal, la autenticación y la infraestructura de procesamiento quedan para etapas posteriores.

### Arquitectura prevista

- Una aplicación web desplegada en Vercel, con entrada escrita y exploración del dictado y la activación mediante capacidades nativas de iOS. Una app nativa queda fuera del planteamiento inicial.
- IA externa para interpretar solicitudes y proponer acciones, sin depender de Apple Intelligence.
- Cherri para compilar la definición de la herramienta y generar un archivo `.shortcut`, seguido de un flujo de firma e importación autorizada por el usuario.
- Supabase Database para almacenar las herramientas, Supabase Storage para guardar los archivos generados y Supabase Edge Functions para procesar las solicitudes e integrarse con la IA.

Las siguientes etapas deberán comprobar de extremo a extremo la generación, firma, importación y ejecución de un Atajo. También deberán validar el mecanismo de activación por voz y la compatibilidad de las acciones en los dispositivos objetivo.

## Brief para la landing

La primera impresión debe explicar en menos de diez segundos qué es ALMA y qué gana quien la usa. La dirección visual es editorial, minimalista, tecnológica y humana, con el cuidado tipográfico y visual de Apple y una identidad propia. Dar prioridad a la tipografía, el espacio y la conexión visual entre la voz y el Atajo. Reservar tarjetas y gradientes para los lugares donde ayuden a entender el contenido y prescindir de emojis decorativos.

| Sección | Contenido |
| --- | --- |
| Hero | Logotipo tipográfico **ALMA**. Título **Si puedes decirlo, puedes crearlo.** Subtítulo «Transforma tu voz en herramientas reales para tu iPhone. Sin código. Sin Apple Intelligence. Sin cambiar de teléfono.» Mostrar una onda de voz que se convierte en un Atajo en un iPhone. |
| Demostración | Recrear el diálogo de la señal SOS y mostrar la aparición del Atajo. Identificar la escena con el rótulo visible **Demostración conceptual** y mantener disponible el diálogo en texto. |
| Cómo funciona | Mostrar los tres pasos **Habla**, **Crea** y **Utiliza**. |
| Posibilidades infinitas | Mostrar los seis ejemplos de esta página como ideas que una persona podría crear. |
| Compatibilidad | Usar **Tu teléfono todavía tiene mucho que ofrecer.** Explicar el objetivo de llegar a dispositivos sin Apple Intelligence y mencionar el iPhone 12 como ejemplo. |
| Accesibilidad | Dar espacio propio al mensaje sobre autonomía tecnológica de las personas ciegas o con baja visión. |
| Cierre | **ALMA.** «Your voice. Your needs. Your technology.» |

### Requisitos de implementación de la landing

- Next.js, TypeScript, Tailwind CSS y Lucide Icons, con una estructura inicial sencilla, componentes reutilizables y preparación para desplegar en Vercel.
- Diseño responsive, jerarquía tipográfica clara y HTML semántico con el idioma de la página declarado.
- Navegación por teclado con foco visible, contraste adecuado y nombres comprensibles para lectores de pantalla. Las imágenes y los iconos informativos deben tener una alternativa textual.
- Animaciones sutiles que respeten `prefers-reduced-motion`. La transformación de la onda de voz en un Atajo debe entenderse también en una versión estática.
- Alcance de presentación. La demostración ilustra cómo sería la experiencia. La IA, la compilación, la firma, Siri, la base de datos y el panel de herramientas pertenecen a fases posteriores.
