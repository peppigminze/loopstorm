// Gemeinsame peppigminze-Leiste (pm-kit.js, als klassisches Script vor dem Spiel geladen):
// Rück-Link zum Hub, Ton, Anleitung und Einstellungen – im selben Look wie alle Spiele auf peppigminze.com.
// Sie sitzt als eigene Zeile über dem Menü-Kopf; im Flug zeigt das HUD den Pause-Knopf im gleichen Stil.

const LAST = 'loopstorm.pmkit.lastSound';

export function mountBar(api) {
  if (typeof window === 'undefined' || !window.PMKit) return null;
  const set = () => api.settings();
  return window.PMKit.mount({
    id: 'loopstorm',
    name: 'LOOPSTORM',
    container: api.container,
    plain: true,
    theme: {
      bg: '#120c1c',
      surface: '#181024',
      text: '#ece8ff',
      muted: '#a59fbf',
      accent: '#ffd66b',
      onAccent: '#120c1c',
      line: 'rgba(255, 255, 255, 0.12)',
      lineStrong: 'rgba(255, 214, 107, 0.45)',
      font: '"Avenir Next", "Segoe UI", "Trebuchet MS", system-ui, sans-serif',
      radius: 10,
    },
    mode: () => (api.mode() === 'menu' ? 'home' : 'off'),
    sound: {
      get: () => !!(set().sound || set().music),
      set: (on) => {
        if (on) {
          let last = null;
          try { last = JSON.parse(localStorage.getItem(LAST)); } catch (e) { last = null; }
          const want = last && (last.sound || last.music) ? last : { sound: true, music: true };
          api.setSetting('sound', !!want.sound);
          api.setSetting('music', !!want.music);
        } else {
          try { localStorage.setItem(LAST, JSON.stringify({ sound: set().sound, music: set().music })); } catch (e) { /* privater Modus */ }
          api.setSetting('sound', false);
          api.setSetting('music', false);
        }
        api.refresh();
      },
    },
    settings: () => api.openTab('mehr', 'einstellungen'),
    info: {
      title: 'So spielst du LOOPSTORM',
      intro: 'Du bist ein Komet. Dein Schweif ist deine Waffe: Kreuze ihn, und alles in der Schleife explodiert.',
      sections: [
        {
          h: 'Steuerung',
          keys: [
            ['WASD / Pfeile', 'Fliegen'],
            ['Ziehen', 'Irgendwo auf den Bildschirm tippen und ziehen'],
            ['Leertaste / Shift', 'Spezial (Touch: Knopf unten rechts oder zweiter Finger)'],
            ['Esc / P', 'Pause'],
            ['1–4', 'Upgrade wählen'],
            ['Enter', 'Start / Noch ein Run'],
          ],
        },
        {
          h: 'So funktioniert es',
          list: [
            'Kreuze deinen eigenen Schweif: Alles im Kreis explodiert – je mehr Gegner, desto mehr Schaden pro Gegner.',
            'Lila Schweiffresser knabbern deinen Schweif an. Weiche Kugeln aus, sammle Staub, öffne Truhen.',
            'Nach dem Boss: Sichern oder Overdrive – 60 Sekunden mehr, doppelte Beute, aber Tod kostet die Hälfte.',
          ],
        },
        {
          h: 'Fortschritt',
          p: 'Mit Staub und Splittern kaufst du Talente und rüstest dich aus. Gespeichert wird automatisch im Browser.',
        },
      ],
      more: { label: 'Mehr & Statistik', run: () => api.openTab('mehr') },
    },
  });
}
