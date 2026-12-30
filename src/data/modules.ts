// Every Fun Phone module: the source of the main menu, the features index and the /features/<slug>/ pages.
// Claims are checked against the app repository (README, PRD, PLAY_STORE_LISTING, PRIVACY and strings, 3.22.20).
import type { IconName } from './icons';

export type Localized = { es: string; en: string };
export type Tint = 'sky' | 'lilac' | 'sand' | 'rose' | 'mint' | 'honey' | 'peach' | 'forest';
export type ModuleGroup = 'phone' | 'tools' | 'yours';

export type ModuleMedia =
  | { kind: 'screen'; src: string; width: number; height: number }
  | { kind: 'clip'; src: string }
  | { kind: 'vignette'; name: 'voice' | 'calendar' | 'pomodoro' | 'cycle' | 'paint' | 'widgets' | 'backup' };

export interface AppModule {
  slug: string;
  group: ModuleGroup;
  icon: IconName;
  tint: Tint;
  name: Localized;
  /** One line for the menu and the index. */
  short: Localized;
  headline: { es: [string, string]; en: [string, string] };
  intro: Localized;
  points: { title: Localized; text: Localized }[];
  /** What the module reads, stores or connects to. */
  data: Localized;
  media: ModuleMedia;
}

const captured = (name: string): ModuleMedia => ({ kind: 'screen', src: `assets/app/screens/{lang}/${name}.webp`, width: 640, height: 1428 });
const p = (es: string, en: string, esText: string, enText: string) => ({ title: { es, en }, text: { es: esText, en: enText } });

export const groups: Record<ModuleGroup, { name: Localized; lead: Localized }> = {
  phone: {
    name: { es: 'Teléfono', en: 'Phone' },
    lead: { es: 'Llamadas y contactos, siempre primero.', en: 'Calls and contacts always come first.' },
  },
  tools: {
    name: { es: 'Herramientas', en: 'Tools' },
    lead: { es: 'Diez extras. Enciende solo los que uses.', en: 'Ten extras. Turn on only the ones you use.' },
  },
  yours: {
    name: { es: 'A tu manera', en: 'Your way' },
    lead: { es: 'Cómo se ve, dónde aparece y cómo se guarda.', en: 'How it looks, where it shows up and how it is saved.' },
  },
};

export const modules: AppModule[] = [
  {
    slug: 'calls', group: 'phone', icon: 'phone', tint: 'sky',
    name: { es: 'Llamadas', en: 'Calls' },
    short: { es: 'Cinco formas de contestar', en: 'Five ways to answer' },
    headline: { es: ['Contesta', 'a tu manera.'], en: ['Answer', 'your way.'] },
    intro: {
      es: 'Elige cómo entra cada llamada y con qué gesto la contestas. Al responder, la misma pantalla se convierte en la llamada activa, sin saltos.',
      en: 'Choose how each call arrives and which gesture answers it. When you pick up, the same screen turns into the active call, without a jump.',
    },
    points: [
      p('Cinco gestos', 'Five gestures', 'Barra deslizante, deslizar hacia arriba, círculo, botones o mantener presionado, para que un roce no conteste por ti.', 'Swipe bar, swipe up, circle, buttons, or press and hold, so a stray tap never answers for you.'),
      p('Ventana o pantalla completa', 'Pop-up or full screen', 'Un aviso pequeño sobre lo que estás haciendo, o la llamada en grande.', 'A small notice over what you are doing, or the call front and center.'),
      p('Responder con mensaje', 'Reply with a message', 'Rechaza con un texto listo o escribe el tuyo.', 'Decline with a ready-made text or write your own.'),
      p('Controles completos', 'Full controls', 'Silenciar, teclado, altavoz, Bluetooth, espera, añadir otra llamada y combinarlas.', 'Mute, keypad, speaker, Bluetooth, hold, add another call and merge them.'),
      p('Teclas de volumen', 'Volume keys', 'Contesta con subir y rechaza con bajar, en pantalla completa.', 'Answer with volume up and decline with volume down, in full screen.'),
      p('Historial claro', 'A clear history', 'Recientes, perdidas y llamadas filtradas en un solo lugar.', 'Recents, missed and filtered calls in one place.'),
    ],
    data: { es: 'Usa los permisos de teléfono y registro de llamadas. Nada de eso sale del dispositivo.', en: 'Uses the phone and call log permissions. None of it leaves the device.' },
    media: { kind: 'clip', src: 'answer-hold' },
  },
  {
    slug: 'backgrounds', group: 'phone', icon: 'image', tint: 'lilac',
    name: { es: 'Fondos y tonos', en: 'Backgrounds and ringtones' },
    short: { es: '18 fondos y 8 tonos propios', en: '18 backgrounds, 8 original tones' },
    headline: { es: ['Un fondo', 'para cada quien.'], en: ['A background', 'for everyone.'] },
    intro: {
      es: 'Dale a cada persona su imagen y su sonido. Sabrás quién llama antes de leer el nombre.',
      en: 'Give each person their own look and sound. You will know who is calling before you read the name.',
    },
    points: [
      p('18 fondos incluidos', '18 built-in backgrounds', 'Trece colores y cinco escenas dibujadas: Dunas, Montañas, Noche estrellada, Olas y Relieve.', 'Thirteen colors and five drawn scenes: Dunes, Mountains, Starry night, Waves and Contour lines.'),
      p('Tu propia foto', 'Your own photo', 'Desde la galería o la cámara, para todas las llamadas o para una persona.', 'From the gallery or the camera, for every call or for one person.'),
      p('Entrante y en curso', 'Incoming and ongoing', 'Usa un fondo para toda la llamada o uno distinto en cada momento.', 'Use one background for the whole call or a different one for each moment.'),
      p('Ocho tonos originales', 'Eight original ringtones', 'Alba, Bosque, Cristal, Neón, Brisa, Clásico, Pulso y Fiesta, con vista previa.', 'Dawn, Forest, Crystal, Neon lights, Breeze, Classic, Pulse and Party, with a preview.'),
      p('Un tono por contacto', 'A ringtone per contact', 'El predeterminado, un sonido del teléfono, uno de Fun Phone o silencio.', 'The phone default, a sound from the phone, one from Fun Phone or silent.'),
    ],
    data: { es: 'Tus fotos se copian al almacenamiento privado de la app y no se incluyen al exportar contactos.', en: 'Your photos are copied to the app’s private storage and are left out of contact exports.' },
    media: captured('backgrounds'),
  },
  {
    slug: 'dialer', group: 'phone', icon: 'keypad', tint: 'sky',
    name: { es: 'Marcador', en: 'Dialer' },
    short: { es: 'Búsqueda T9 y llamada rápida', en: 'T9 search and speed dial' },
    headline: { es: ['Marca mejor.', 'Llama más rápido.'], en: ['Dial smarter.', 'Call faster.'] },
    intro: {
      es: 'Escribe un nombre con los números o parte de un teléfono. El contacto aparece mientras marcas.',
      en: 'Spell a name with the number keys or type part of a phone number. The contact shows up as you dial.',
    },
    points: [
      p('Búsqueda T9', 'T9 search', 'Encuentra por nombre, apellido o número desde el mismo teclado, sin preocuparte por las tildes.', 'Find people by first name, last name or number from the same keypad, accents or not.'),
      p('País al instante', 'Country at a glance', 'La bandera y el prefijo aparecen a medida que escribes.', 'The flag and country code appear as you type.'),
      p('Llamada rápida', 'Speed dial', 'Mantén presionado un número para llamar a la persona que le asignaste.', 'Hold a key to call the person you assigned to it.'),
      p('Doble SIM', 'Dual SIM', 'Una SIM predeterminada o la pregunta en cada llamada, en dispositivos compatibles.', 'A default SIM or a prompt on every call, on supported devices.'),
      p('Tonos y vibración', 'Tones and vibration', 'Los tonos siguen el ajuste de tu teléfono; la vibración tiene patrón y duración.', 'Tones follow your phone’s own setting; vibration has its own pattern and length.'),
    ],
    data: { es: 'Busca en tus contactos dentro del teléfono.', en: 'Searches your contacts on the phone itself.' },
    media: { kind: 'screen', src: 'assets/store/ui/{lang}/dialer.webp', width: 720, height: 1607 },
  },
  {
    slug: 'contacts', group: 'phone', icon: 'users', tint: 'rose',
    name: { es: 'Contactos y favoritos', en: 'Contacts and favorites' },
    short: { es: 'Tu gente, a un toque', en: 'Your people, one tap away' },
    headline: { es: ['Tu gente.', 'A un toque.'], en: ['Your people.', 'One tap away.'] },
    intro: {
      es: 'Favoritos con rostro y una agenda que se mantiene limpia. Mantén presionada una foto y elige qué hacer sin levantar el dedo.',
      en: 'Favorites with a face and an address book that stays tidy. Hold a photo and choose what to do without lifting your finger.',
    },
    points: [
      p('Acciones en abanico', 'Actions that fan out', 'Llamar, escribir, WhatsApp o quitar de favoritos, alrededor de tu dedo.', 'Call, text, WhatsApp or remove, right around your finger.'),
      p('Etiquetas', 'Tags', 'Agrupa contactos como te sirva.', 'Group contacts any way you like.'),
      p('Duplicados', 'Duplicates', 'Encuéntralos y combínalos, o márcalos para ignorarlos.', 'Find and merge them, or mark the ones to ignore.'),
      p('Papelera', 'Recycle bin', 'Recupera un contacto que borraste.', 'Bring back a contact you deleted.'),
      p('Importa y exporta', 'Import and export', 'vCard y JSON, para entrar y salir cuando quieras.', 'vCard and JSON, to come and go as you please.'),
      p('Comparte por QR', 'Share by QR', 'Muestra un código y la otra persona guarda el contacto.', 'Show a code and the other person saves the contact.'),
    ],
    data: { es: 'Las cuentas que conectes en Android, como Google, pueden sincronizar contactos según sus propios ajustes.', en: 'Accounts you connect in Android, such as Google, may sync contacts under their own settings.' },
    media: { kind: 'clip', src: 'favorites-fan' },
  },
  {
    slug: 'spam-filter', group: 'phone', icon: 'shield', tint: 'mint',
    name: { es: 'Filtro de spam', en: 'Spam filter' },
    short: { es: 'Reglas que se aplican en tu teléfono', en: 'Rules that run on your phone' },
    headline: { es: ['Menos llamadas', 'que no quieres.'], en: ['Fewer calls', 'you don’t want.'] },
    intro: {
      es: 'Enciende las reglas que necesitas. Las llamadas filtradas no suenan y quedan en el historial como bloqueadas.',
      en: 'Turn on the rules you need. Filtered calls don’t ring, and they stay in your history marked as blocked.',
    },
    points: [
      p('Bloqueados en cualquier formato', 'Blocked in any format', 'Reconoce un número bloqueado con o sin su prefijo de país.', 'Recognizes a blocked number with or without its country code.'),
      p('Números ocultos', 'Hidden numbers', 'Frena a quien no muestra su número.', 'Stops callers who hide their number.'),
      p('Números suplantados', 'Spoofed numbers', 'Usa la verificación de tu operador, donde existe.', 'Uses your carrier’s verification, where available.'),
      p('Parecidos al tuyo', 'Similar to yours', 'Un truco habitual del spam. Tus contactos siguen sonando.', 'A common spam trick. Your contacts still ring.'),
      p('Desconocidos, con excepciones', 'Unknown, with exceptions', 'Bloquéalos o déjalos sonar en silencio. Puedes permitir a quien llamaste hace poco o a quien insiste.', 'Block them or let them ring silently. You can allow people you called recently or repeated calls.'),
    ],
    data: { es: 'Ningún número se consulta en internet.', en: 'No number is ever looked up online.' },
    media: captured('spam-filter'),
  },
  {
    slug: 'notes', group: 'tools', icon: 'note', tint: 'peach',
    name: { es: 'Notas', en: 'Notes' },
    short: { es: 'Listas, recordatorios y audio', en: 'Checklists, reminders and audio' },
    headline: { es: ['Notas siempre', 'en orden.'], en: ['Notes that', 'stay organized.'] },
    intro: {
      es: 'Texto con formato, listas, recordatorios y grabaciones en un mismo sitio, con carpetas y etiquetas para encontrarlo todo.',
      en: 'Rich text, checklists, reminders and recordings in one place, with folders and tags to find it all.',
    },
    points: [
      p('Texto y listas', 'Text and checklists', 'Títulos, estilos, colores, enlaces, imágenes y listas para marcar.', 'Headings, styles, colors, links, images and lists to tick off.'),
      p('Recordatorios que se repiten', 'Reminders that repeat', 'Cada día, semana, mes o el intervalo que definas, con aviso anticipado.', 'Every day, week, month or your own interval, with an early heads-up.'),
      p('Notas de voz', 'Voice notes', 'Graba una idea y guárdala junto al resto.', 'Record an idea and keep it with the rest.'),
      p('Bloqueo por nota', 'Lock any note', 'Protege una nota, lista o grabación con PIN o biometría.', 'Protect a note, checklist or recording with PIN or biometrics.'),
      p('Desde fuera de la app', 'From outside the app', 'Un widget en la pantalla de inicio y un botón en los ajustes rápidos.', 'A home screen widget and a quick settings tile.'),
      p('Papelera', 'Recycle bin', 'Lo borrado se puede recuperar.', 'What you delete can be restored.'),
    ],
    data: { es: 'Se guardan en el teléfono. El micrófono se pide solo al grabar.', en: 'Stored on the phone. The microphone is requested only when you record.' },
    media: captured('notes'),
  },
  {
    slug: 'vault', group: 'tools', icon: 'lock', tint: 'forest',
    name: { es: 'Bóveda de contraseñas', en: 'Password vault' },
    short: { es: 'Cifrada, con 2FA y autocompletado', en: 'Encrypted, with 2FA and autofill' },
    headline: { es: ['Contraseñas y', 'códigos 2FA.'], en: ['Passwords and', '2-step codes.'] },
    intro: {
      es: 'Una bóveda cifrada con Tink y el Android Keystore. Se abre con PIN o biometría y se bloquea al salir o apagar la pantalla.',
      en: 'A vault encrypted with Tink and the Android Keystore. It opens with PIN or biometrics and locks when you leave or turn off the screen.',
    },
    points: [
      p('Códigos de dos pasos', 'Two-step codes', 'Escanea el QR de configuración y tendrás el código junto a la contraseña.', 'Scan the setup QR and the code lives next to the password.'),
      p('Autocompletado', 'Autofill', 'Rellena los inicios de sesión de Android tras desbloquear la bóveda.', 'Fills Android sign-in forms once you unlock the vault.'),
      p('Generador y fortaleza', 'Generator and strength', 'Crea claves seguras y mira qué tan fuertes son.', 'Create strong passwords and see how strong they are.'),
      p('Aviso de reutilizadas', 'Reuse warnings', 'Te dice qué contraseñas usas en más de un sitio.', 'Tells you which passwords you use in more than one place.'),
      p('Exportación cifrada', 'Encrypted export', 'Un archivo protegido con tu propia frase.', 'A file protected by your own passphrase.'),
      p('Carpetas y papelera', 'Folders and recycle bin', 'Orden para muchas cuentas y margen para arrepentirte.', 'Order for many accounts, and room to change your mind.'),
    ],
    data: { es: 'Las credenciales permanecen cifradas en el dispositivo.', en: 'Your credentials stay encrypted on the device.' },
    media: captured('vault'),
  },
  {
    slug: 'expenses', group: 'tools', icon: 'wallet', tint: 'mint',
    name: { es: 'Gastos', en: 'Expenses' },
    short: { es: 'Presupuestos y resumen anual', en: 'Budgets and a yearly summary' },
    headline: { es: ['Tu año', 'en números.'], en: ['Your year', 'in numbers.'] },
    intro: {
      es: 'Escribe «Almuerzo 25000 ayer» y el movimiento se llena solo. Los presupuestos te avisan antes de pasarte.',
      en: 'Type an amount, a note and a day in one line and the entry fills itself in. Budgets warn you before you go over.',
    },
    points: [
      p('Captura rápida', 'Quick capture', 'En una sola línea, escrita o dictada.', 'In a single line, typed or dictated.'),
      p('Presupuestos con alertas', 'Budgets with alerts', 'Un límite mensual por categoría y un aviso al 75 % y al superarlo.', 'A monthly limit per category, with alerts at 75% and when you exceed it.'),
      p('Movimientos fijos', 'Fixed entries', 'Lo que se repite se suma a cada mes.', 'Recurring amounts are added to every month.'),
      p('Mes y año', 'Month and year', 'Saldo, ingresos y gastos con totales por mes.', 'Balance, income and spending with monthly totals.'),
      p('Búsqueda con filtros', 'Search with filters', 'Por nota, categoría, fecha o importe.', 'By note, category, date or amount.'),
      p('CSV', 'CSV', 'Exporta e importa tus movimientos.', 'Export and import your entries.'),
    ],
    data: { es: 'Todo se calcula en el teléfono. Puedes pedir PIN o biometría para abrir esta sección.', en: 'Everything is worked out on the phone. You can require PIN or biometrics to open this section.' },
    media: captured('expenses'),
  },
  {
    slug: 'qr', group: 'tools', icon: 'qr', tint: 'forest',
    name: { es: 'Códigos QR', en: 'QR codes' },
    short: { es: 'Escanea, crea y comparte', en: 'Scan, create and share' },
    headline: { es: ['Crea un QR', 'en segundos.'], en: ['Create a QR', 'in seconds.'] },
    intro: {
      es: 'Un lector y un generador en la misma herramienta, para enlaces, redes Wi-Fi, correos, teléfonos y contactos.',
      en: 'A reader and a generator in one tool, for links, Wi-Fi networks, emails, phone numbers and contacts.',
    },
    points: [
      p('Lee desde donde sea', 'Read from anywhere', 'Con la cámara, con flash si hace falta, o desde una imagen de la galería.', 'With the camera, with the flash if you need it, or from a gallery image.'),
      p('Wi-Fi sin dictar claves', 'Wi-Fi without spelling it out', 'Crea el código de tu red y que lo escaneen.', 'Create a code for your network and let people scan it.'),
      p('Con tu estilo', 'In your style', 'Ocho colores y módulos rectos, curvos o en puntos.', 'Eight colors, with straight, curved or dotted modules.'),
      p('Contactos', 'Contacts', 'Comparte una ficha o guarda la que escaneas.', 'Share a card or save the one you scan.'),
      p('Historial', 'History', 'Vuelve a los códigos que creaste o leíste.', 'Go back to codes you created or read.'),
    ],
    data: { es: 'La imagen se procesa en el dispositivo. Los códigos Wi-Fi no se guardan en el historial porque llevan la contraseña.', en: 'Images are processed on the device. Wi-Fi codes are kept out of the history because they hold the password.' },
    media: captured('qr'),
  },
  {
    slug: 'voice', group: 'tools', icon: 'mic', tint: 'lilac',
    name: { es: 'Voz', en: 'Voice' },
    short: { es: 'De voz a texto y al revés', en: 'Speech to text and back' },
    headline: { es: ['Habla y léelo.', 'Escribe y escúchalo.'], en: ['Say it, read it.', 'Type it, hear it.'] },
    intro: {
      es: 'Dicta y obtén el texto, o pega un texto y escúchalo con la voz que elijas.',
      en: 'Dictate and get the text, or paste some text and hear it in the voice you choose.',
    },
    points: [
      p('Voz a texto', 'Speech to text', 'Elige el idioma, habla y copia la transcripción.', 'Pick the language, speak and copy the transcript.'),
      p('Texto a voz', 'Text to speech', 'Con las voces instaladas en tu Android, su velocidad y su tono.', 'With the voices installed on your Android, plus speed and pitch.'),
      p('Comparte el audio', 'Share the audio', 'Convierte un texto en un archivo y envíalo.', 'Turn text into a file and send it.'),
      p('Desde tus notas', 'From your notes', 'Pasa una nota a audio sin copiar y pegar.', 'Turn a note into audio without copy and paste.'),
    ],
    data: { es: 'Usa el proveedor de voz de tu Android, que puede necesitar conexión.', en: 'Uses your Android speech provider, which may need a connection.' },
    media: { kind: 'vignette', name: 'voice' },
  },
  {
    slug: 'calendar', group: 'tools', icon: 'calendar', tint: 'rose',
    name: { es: 'Calendario', en: 'Calendar' },
    short: { es: 'Festivos, cumpleaños y eventos', en: 'Holidays, birthdays and events' },
    headline: { es: ['El mes entero', 'en una vista.'], en: ['Your whole month', 'in one view.'] },
    intro: {
      es: 'Los festivos de tu país, los cumpleaños de tus contactos y los eventos de tus calendarios en una sola agenda.',
      en: 'Your country’s holidays, your contacts’ birthdays and your calendar events in a single agenda.',
    },
    points: [
      p('Festivos por país', 'Holidays by country', 'Elige país y año. Solo se consultan si lo apruebas.', 'Choose a country and year. They are fetched only if you approve.'),
      p('Cumpleaños', 'Birthdays', 'Salen de tus contactos, en su fecha exacta.', 'Taken from your contacts, on the exact date.'),
      p('Tus calendarios', 'Your calendars', 'Acceso de solo lectura a los que elijas.', 'Read-only access to the ones you choose.'),
      p('Recordatorio en un toque', 'A reminder in one tap', 'Toca un día y créalo. Se guarda en Notas.', 'Tap a day and create one. It is saved in Notes.'),
    ],
    data: { es: 'Los festivos envían solo país y año a Nager.Date, tras tu aprobación. Tus eventos nunca se envían.', en: 'Holidays send only the country and year to Nager.Date, after you approve. Your events are never sent.' },
    media: { kind: 'vignette', name: 'calendar' },
  },
  {
    slug: 'pomodoro', group: 'tools', icon: 'timer', tint: 'peach',
    name: { es: 'Pomodoro', en: 'Pomodoro' },
    short: { es: 'Concéntrate por bloques', en: 'Focus in blocks' },
    headline: { es: ['Trabaja un rato.', 'Descansa de verdad.'], en: ['Work a while.', 'Really rest.'] },
    intro: {
      es: 'Bloques de trabajo y descanso que siguen contando aunque cambies de app.',
      en: 'Work and break blocks that keep counting even when you switch apps.',
    },
    points: [
      p('A tu ritmo', 'At your pace', 'Define los minutos de trabajo, de descanso y del descanso largo.', 'Set the minutes for work, breaks and the long break.'),
      p('Cuenta tus sesiones', 'Counts your sessions', 'Ves cuántas llevas y cuántas faltan para el descanso largo.', 'See how many you have done and how many are left until the long break.'),
      p('En segundo plano', 'In the background', 'Una notificación te avisa al terminar cada bloque.', 'A notification tells you when each block ends.'),
    ],
    data: { es: 'No necesita internet ni datos personales.', en: 'Needs no internet and no personal data.' },
    media: { kind: 'vignette', name: 'pomodoro' },
  },
  {
    slug: 'cycle', group: 'tools', icon: 'heart', tint: 'rose',
    name: { es: 'Calendario menstrual', en: 'Cycle calendar' },
    short: { es: 'Predicciones que nadie más ve', en: 'Predictions nobody else sees' },
    headline: { es: ['Tu ciclo,', 'solo para ti.'], en: ['Your cycle,', 'just for you.'] },
    intro: {
      es: 'Configura tu ciclo habitual y consulta una estimación de cada fase, sin cuenta y sin nube.',
      en: 'Set your usual cycle and see an estimate of each phase, with no account and no cloud.',
    },
    points: [
      p('Fases del ciclo', 'Cycle phases', 'Menstrual, folicular, ovulación y lútea, con sus fechas estimadas.', 'Menstrual, follicular, ovulation and luteal, with estimated dates.'),
      p('Ajustado a ti', 'Tuned to you', 'Cambia la duración del ciclo y de la fase lútea.', 'Change the length of your cycle and your luteal phase.'),
      p('Un consejo al día', 'A daily tip', 'Una sugerencia breve según la fase.', 'A short suggestion for each phase.'),
      p('Bórralo cuando quieras', 'Erase it any time', 'Restablecer elimina la configuración del dispositivo.', 'Reset removes the settings from the device.'),
    ],
    data: { es: 'Se guarda solo en este dispositivo. Son estimaciones con fines educativos, no un registro clínico.', en: 'Stored only on this device. These are educational estimates, not a medical record.' },
    media: { kind: 'vignette', name: 'cycle' },
  },
  {
    slug: 'paint', group: 'tools', icon: 'brush', tint: 'honey',
    name: { es: 'Pintura', en: 'Paint' },
    short: { es: 'Pinceles, formas y collages', en: 'Brushes, shapes and collages' },
    headline: { es: ['Un lienzo', 'en el bolsillo.'], en: ['A canvas', 'in your pocket.'] },
    intro: {
      es: 'Dibuja desde cero, escribe sobre una foto o arma un collage, y guárdalo en tu galería.',
      en: 'Draw from scratch, write on a photo or build a collage, then save it to your gallery.',
    },
    points: [
      p('Ocho pinceles', 'Eight brushes', 'Normal, punteado, punto, caligrafía, marcador, aerosol, boceto y brillo.', 'Normal, dashed, dotted, calligraphy, marker, spray, sketch and glow.'),
      p('Formas y texto', 'Shapes and text', 'Muévelos, gíralos y cambia su tamaño con dos dedos.', 'Move, rotate and resize them with two fingers.'),
      p('Collages', 'Collages', 'Seis plantillas para combinar de dos a cuatro fotos.', 'Six layouts to combine two to four photos.'),
      p('Desenfoque', 'Blur', 'Oculta una cara o un dato antes de compartir.', 'Hide a face or a detail before sharing.'),
    ],
    data: { es: 'Las imágenes se editan en el teléfono y tú decides con quién compartirlas.', en: 'Images are edited on the phone, and you decide who gets them.' },
    media: { kind: 'vignette', name: 'paint' },
  },
  {
    slug: 'games', group: 'tools', icon: 'gamepad', tint: 'honey',
    name: { es: 'Juegos', en: 'Games' },
    short: { es: 'Diez clásicos con récords', en: 'Ten classics with records' },
    headline: { es: ['Un arcade', 'sin anuncios.'], en: ['An arcade', 'without ads.'] },
    intro: {
      es: 'Diez minijuegos clásicos con marcador, récords y datos curiosos. Funcionan sin conexión.',
      en: 'Ten classic mini games with a scoreboard, records and fun facts. They work offline.',
    },
    points: [
      p('Reflejos', 'Reflexes', 'Fun Bird, Snake y Breakout.', 'Fun Bird, Snake and Breakout.'),
      p('Lógica', 'Logic', 'Sudoku, Buscaminas, 2048 en tablero de 5 × 5 y Rompecabezas.', 'Sudoku, Minesweeper, 2048 on a 5 × 5 board and Puzzle.'),
      p('Memoria y palabras', 'Memory and words', 'Cartas de memoria, Ahorcado y Tres en línea.', 'Memory Cards, Hangman and Tic Tac Toe.'),
      p('Tus récords', 'Your records', 'Mejor puntaje, mejor tiempo, partidas y juego favorito.', 'High score, best time, games played and favorite game.'),
    ],
    data: { es: 'Sin anuncios, sin compras y sin conexión.', en: 'No ads, no purchases and no connection.' },
    media: captured('games'),
  },
  {
    slug: 'style', group: 'yours', icon: 'palette', tint: 'sand',
    name: { es: 'Estilos y colores', en: 'Styles and colors' },
    short: { es: '3 estilos, 33 colores, 13 iconos', en: '3 styles, 33 colors, 13 icons' },
    headline: { es: ['Tres estilos.', 'Todos tuyos.'], en: ['Three styles.', 'All yours.'] },
    intro: {
      es: 'Moderno, Minimalista o Retro. Después elige el tema, el color, la fuente y hasta el icono de la app.',
      en: 'Modern, Minimalist or Retro. Then pick the theme, the color, the font and even the app icon.',
    },
    points: [
      p('Claro y tres oscuros', 'Light and three darks', 'AMOLED, gris oscuro o atenuado, según la hora y tu pantalla.', 'AMOLED, dark gray or dim, to suit the hour and your screen.'),
      p('33 colores de acento', '33 accent colors', 'Del azul original a salvia o terracota. Además, un modo en blanco y negro.', 'From the original blue to sage or terracotta, plus a black and white mode.'),
      p('Más de 25 fuentes', '25+ fonts', 'Legibles, con remates, monoespaciadas y expresivas.', 'Readable, serif, monospaced and expressive.'),
      p('13 iconos', '13 icons', 'De la agenda original a un teléfono de disco.', 'From the original address book to a rotary phone.'),
      p('Movimiento', 'Motion', 'Estilo y velocidad de las transiciones, o ninguna.', 'Transition style and speed, or none at all.'),
      p('Texto grande y TalkBack', 'Large text and TalkBack', 'Etiquetas y navegación pensadas para servicios de accesibilidad.', 'Labels and navigation built for accessibility services.'),
    ],
    data: { es: 'Tus ajustes se pueden exportar y restaurar en otro teléfono.', en: 'You can export your settings and restore them on another phone.' },
    media: captured('style-retro'),
  },
  {
    slug: 'widgets', group: 'yours', icon: 'widgets', tint: 'sky',
    name: { es: 'Widgets y atajos', en: 'Widgets and shortcuts' },
    short: { es: 'Lo que usas, en tu inicio', en: 'What you use, on your home screen' },
    headline: { es: ['Fun Phone,', 'sin abrirla.'], en: ['Fun Phone,', 'without opening it.'] },
    intro: {
      es: 'Cuatro widgets y accesos directos a lo que más usas, con los colores de tu fondo o los de la app.',
      en: 'Four widgets and shortcuts to what you use most, in your wallpaper’s colors or the app’s own.',
    },
    points: [
      p('Favoritos', 'Favorites', 'Llama a tu gente desde la pantalla de inicio.', 'Call your people from the home screen.'),
      p('Llamadas recientes', 'Recent calls', 'Devuelve una llamada, o muestra solo las perdidas.', 'Return a call, or show only the missed ones.'),
      p('Notas', 'Notes', 'Tus últimas notas y un botón para crear otra.', 'Your latest notes and a button to add one.'),
      p('Gastos', 'Expenses', 'Cuánto llevas del presupuesto del mes.', 'How much of this month’s budget you have used.'),
      p('Accesos directos', 'Shortcuts', 'Ancla el marcador, las notas, las contraseñas, los juegos y más.', 'Pin the dialer, notes, passwords, games and more.'),
    ],
    data: { es: 'Las notas protegidas y los gastos bloqueados no muestran su contenido en el widget.', en: 'Protected notes and locked expenses never show their content in the widget.' },
    media: { kind: 'vignette', name: 'widgets' },
  },
  {
    slug: 'backup', group: 'yours', icon: 'archive', tint: 'forest',
    name: { es: 'Respaldo y bloqueo', en: 'Backup and app lock' },
    short: { es: 'Un archivo cifrado que guardas tú', en: 'An encrypted file you keep' },
    headline: { es: ['Tus datos,', 'en tus manos.'], en: ['Your data,', 'in your hands.'] },
    intro: {
      es: 'No hay nube que se pueda filtrar. Creas un único archivo cifrado con tu frase y lo guardas donde prefieras.',
      en: 'There is no cloud to leak. You create a single file, encrypted with your passphrase, and keep it wherever you like.',
    },
    points: [
      p('Respaldo completo', 'Full backup', 'Todo en un archivo cifrado, listo para restaurar en otro teléfono.', 'Everything in one encrypted file, ready to restore on another phone.'),
      p('Bloqueo de la app', 'App lock', 'Pide PIN o biometría para abrir Fun Phone.', 'Require PIN or biometrics to open Fun Phone.'),
      p('Bloqueo por sección', 'Lock by section', 'Protege solo las notas, las contraseñas o los gastos.', 'Protect just your notes, passwords or expenses.'),
      p('Formatos abiertos', 'Open formats', 'Contactos en vCard y JSON, gastos en CSV.', 'Contacts as vCard and JSON, expenses as CSV.'),
    ],
    data: { es: 'El respaldo en la nube de Android está desactivado para la app.', en: 'Android cloud backup is turned off for the app.' },
    media: { kind: 'vignette', name: 'backup' },
  },
];

export const modulesByGroup = (group: ModuleGroup) => modules.filter((module) => module.group === group);
export const moduleBySlug = (slug: string) => modules.find((module) => module.slug === slug)!;
