/* ============================================================
   JIZURA — song-specific preset: Make a Tuesday Feel Like June
   Adds a one-click romantic ballad setup without changing lyrics,
   audio, or the user's selected background media.
   ============================================================ */
(() => {
  'use strict';
  const button = document.getElementById('btnJuneRomance');
  if (!button) return;

  const setValue = (id, value, eventName = 'input') => {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = value;
    el.dispatchEvent(new Event(eventName, { bubbles: true }));
  };

  button.addEventListener('click', () => {
    // Project identity
    setValue('songTitle', 'Make a Tuesday Feel Like June');
    setValue('songArtist', 'ZOCOLIA MUSIC');

    // English lyrics + the built-in gentle ballad direction
    setValue('lyricLang', 'en', 'change');
    document.querySelectorAll('.themeSel').forEach(el => {
      el.value = 'ballad';
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    // YouTube landscape export defaults: Full HD, 30 fps
    ['outAspect', 'eAspect'].forEach(id => setValue(id, '16:9', 'change'));
    ['outRes', 'eRes'].forEach(id => setValue(id, '1080', 'change'));
    ['outFps', 'eFps'].forEach(id => setValue(id, '30', 'change'));

    // Reuse JIZURA's own ballad-aware planner so the look stays compatible
    // with the editor's existing style, timing, preview and export pipeline.
    const apply = document.getElementById('btnOmakase');
    if (apply) apply.click();

    // Keep the user in the lyric editor and make the song-specific title visible.
    const lyrics = document.getElementById('lyrics');
    if (lyrics) lyrics.focus();
  });
})();
