// The Tools screen of the app: order, names and descriptions from ToolsRegistry.kt and its strings.
// `module` is the page of the site that covers each row.
export const appTools = [
  { module: 'notes', icon: 'note', name: { es: 'Notas', en: 'Notes' }, about: { es: 'Organiza notas, listas, recordatorios y audios con respaldo cifrado.', en: 'Organize notes, checklists, reminders, and voice memos with encrypted backup.' } },
  { module: 'expenses', icon: 'piggy', name: { es: 'Gestor de gastos', en: 'Expense manager' }, about: { es: 'Controla tus transacciones, presupuestos y estadísticas desde un solo lugar.', en: 'Track transactions, budgets, and stats from a single dashboard.' } },
  { module: 'voice', icon: 'micLine', name: { es: 'Herramientas de voz', en: 'Voice tools' }, about: { es: 'Transcribe tu voz, reproduce TTS y comparte resultados al instante.', en: 'Transcribe speech instantly, pick TTS voices, and share the output.' } },
  { module: 'calendar', icon: 'calendar', name: { es: 'Calendario de festivos', en: 'Holidays calendar' }, about: { es: 'Explora festivos por país y conecta los eventos de tu calendario de Google.', en: 'Explore holidays by country and connect events from your Google calendar.' } },
  { module: 'games', icon: 'gamepad', name: { es: 'Juegos', en: 'Games' }, about: { es: 'Disfruta mini juegos retro, rompecabezas y desafíos relajados.', en: 'Play retro mini games, puzzles, and casual challenges.' } },
  { module: 'paint', icon: 'palette', name: { es: 'Pintar', en: 'Paint' }, about: { es: 'Crea bocetos o arte libre con pinceles dinámicos y exportación rápida.', en: 'Sketch or create digital art with expressive brushes and quick export.' } },
  { module: 'vault', icon: 'key', name: { es: 'Gestor de contraseñas', en: 'Password manager' }, about: { es: 'Guarda, genera y protege tus claves localmente de forma segura.', en: 'Securely store, generate, and protect your keys locally.' } },
  { module: 'cycle', icon: 'favorite', name: { es: 'Calendario menstrual', en: 'Cycle calendar' }, about: { es: 'Consulta predicciones del ciclo, ventanas de fertilidad y tips rápidos.', en: 'Track cycle predictions, fertile windows, and quick tips.' } },
  { module: 'qr', icon: 'scanQr', name: { es: 'Leer QR', en: 'Read QR' }, about: { es: 'Escanea códigos en vivo o desde la galería para contactos, Wi-Fi y más.', en: 'Scan live or gallery QR codes to import contacts, Wi-Fi, and more.' } },
  { module: 'qr', icon: 'qrCode', name: { es: 'Crear QR', en: 'Create QR' }, about: { es: 'Genera códigos QR con contactos, texto, Wi-Fi o respaldos listos para compartir.', en: 'Create QR codes for contacts, text, Wi-Fi, or backups ready to share.' } },
  { module: 'pomodoro', icon: 'timer', name: { es: 'Pomodoro', en: 'Pomodoro' }, about: { es: 'Temporizador de productividad 25–5 con sonidos y personalización.', en: '25–5 productivity timer with sounds and customization.' } },
] as const;
