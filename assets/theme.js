/* Runs before the page paints. White by default; remembers a visitor who switches to black. */
{
  let t;
  try { t = localStorage.getItem('theme') } catch {}
  document.documentElement.dataset.theme = t === 'black' ? 'black' : 'white';
}
