const g = document.getElementById('c').getContext('2d');
await Promise.all([400, 500, 600, 700].flatMap(w => [`${w} 40px Inter`, `${w} 40px InterTight`, `${w} 40px JBMono`]).map(f => document.fonts.load(f)));
const Q = new URLSearchParams(location.search);
const spec = await (await fetch(Q.get('spec') || 'jobs/reel.json')).json();
globalThis.STYLE = spec.style || {};   // per-reel style pack (5 Dec 2026): read by reel.js / characters.js at import
const { init, render, events, addScenes } = await import('./reel.js');
addScenes((await import('./moments.js')).default);
addScenes((await import('./memes.js')).default);
if (spec.scenes) addScenes((await import('./' + spec.scenes)).default);
window.DUR = init(spec);
window.EV = events();
window.render = t => render(g, t);
window.READY = true;
