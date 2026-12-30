// The call backgrounds, ringtones and fictional contacts used in the demos.
// Names and order come from CallBackground.kt and the strings in the app repository.
export const callBackgrounds = [
  { id: 'peaks', es: 'Montañas', en: 'Mountains' },
  { id: 'dunes', es: 'Dunas', en: 'Dunes' },
  { id: 'starry', es: 'Noche estrellada', en: 'Starry night' },
  { id: 'waves', es: 'Olas', en: 'Waves' },
  { id: 'contour', es: 'Relieve', en: 'Contour lines' },
  { id: 'aurora', es: 'Aurora', en: 'Northern lights' },
  { id: 'sunset', es: 'Atardecer', en: 'Sunset' },
  { id: 'ocean', es: 'Océano', en: 'Ocean' },
  { id: 'forest', es: 'Bosque', en: 'Forest' },
  { id: 'midnight', es: 'Medianoche', en: 'Midnight' },
  { id: 'ember', es: 'Brasa', en: 'Ember' },
  { id: 'graphite', es: 'Grafito', en: 'Graphite' },
  { id: 'steel', es: 'Acero', en: 'Steel' },
  { id: 'plum', es: 'Ciruela', en: 'Plum' },
  { id: 'bronze', es: 'Bronce', en: 'Bronze' },
  { id: 'rose', es: 'Rosa viejo', en: 'Dusty rose' },
  { id: 'lagoon', es: 'Laguna', en: 'Lagoon' },
  { id: 'black', es: 'Negro', en: 'Black' },
];

const closing = { es: 'Pruébala y luego me llamas.', en: 'Try it, then call me back.' };
export const callers = [
  {
    name: 'Emma Wilson', number: '+1 555 010 0004', photo: 'emma', background: 'peaks',
    lines: [{ es: '¿Viste mi fondo? Cada persona puede tener el suyo.', en: 'See my background? Everyone can have their own.' }, { es: 'Y contestaste sin ver un solo anuncio.', en: 'And you answered without seeing a single ad.' }, closing],
  },
  {
    name: 'Leo Martín', number: '+1 555 010 0003', photo: 'leo', background: 'lagoon',
    lines: [{ es: 'Me marcaste con T9: 536 y ya salía yo.', en: 'You found me with T9: 536 and there I was.' }, { es: 'Más abajo puedes probar el teclado.', en: 'You can try the keypad further down.' }, closing],
  },
  {
    name: 'Marco Vega', number: '+1 555 010 0000', photo: 'marco', background: 'starry',
    lines: [{ es: 'Sin cuenta, sin analítica, sin nube.', en: 'No account, no analytics, no cloud.' }, { es: 'Y el código es público. Lo puedes leer.', en: 'And the code is public. You can read it.' }, closing],
  },
  {
    name: 'Alex Rivera', number: '+1 555 010 0001', photo: 'alex', background: 'sunset',
    lines: [{ es: 'También trae diez juegos. Hay uno en esta página.', en: 'It comes with ten games. One is on this page.' }, { es: 'Avísame si pasas de 2048.', en: 'Let me know if you get past 2048.' }, closing],
  },
];

export const contacts = [
  { name: 'Emma Wilson', number: '15550100004', photo: 'emma' },
  { name: 'Leo Martín', number: '15550100003', photo: 'leo' },
  { name: 'Sofía Torres', number: '15550100006', photo: 'sofia' },
  { name: 'Marco Vega', number: '15550100000', photo: 'marco' },
  { name: 'Alex Rivera', number: '15550100001', photo: 'alex' },
  { name: 'Daniel Costa', number: '15550100005', photo: 'daniel' },
  { name: 'Lucía Silva', number: '15550100008', photo: 'lucia' },
  { name: 'Mateo Ruiz', number: '15550100009', photo: 'mateo' },
  { name: 'Maya Chen', number: '15550100010', photo: 'maya' },
  { name: 'Liam Becker', number: '15550100011', photo: 'liam' },
];

export const ringtones = [
  { id: 'dawn', es: 'Alba', en: 'Dawn', about: { es: 'Kalimba cálida', en: 'Warm kalimba' } },
  { id: 'classic', es: 'Clásico', en: 'Classic', about: { es: 'Campana de teléfono', en: 'Telephone bell' } },
  { id: 'fiesta', es: 'Fiesta', en: 'Party', about: { es: 'Marimba y congas', en: 'Marimba and congas' } },
  { id: 'forest', es: 'Bosque', en: 'Forest', about: { es: 'Marimba con movimiento', en: 'Lively marimba' } },
  { id: 'crystal', es: 'Cristal', en: 'Crystal', about: { es: 'Campanas de vidrio', en: 'Glass bells' } },
  { id: 'neon', es: 'Neón', en: 'Neon lights', about: { es: 'Sintetizador y batería', en: 'Synth and drums' } },
  { id: 'breeze', es: 'Brisa', en: 'Breeze', about: { es: 'Piano eléctrico suave', en: 'Soft electric piano' } },
  { id: 'pulse', es: 'Pulso', en: 'Pulse', about: { es: 'Limpio y discreto', en: 'Clean and discreet' } },
];
