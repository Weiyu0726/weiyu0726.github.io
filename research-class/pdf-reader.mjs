const documentId = new URLSearchParams(location.search).get('paper');
const paper = [...window.PAPERS, ...window.PAPER_FORMATS].find(item => item.id === documentId) || window.PAPERS[0];
const surface = document.querySelector('#surface');
const sheet = document.querySelector('#sheet');
const message = document.querySelector('#message');
const number = document.querySelector('#page');
const scale = document.querySelector('#scale');
const back = document.querySelector('#back');
const forward = document.querySelector('#forward');
const total = document.querySelector('#total');
document.title = paper.title + ' · PDF';
let doc, task, generation = 0, page = 1, lastWidth = 0, timer;
function controls() {
  number.value = String(page);
  back.disabled = !doc || page === 1;
  forward.disabled = !doc || page === doc.numPages;
}
function fail() {
  message.className = '';
  message.textContent = '可直接在浏览器中阅读这份文件。 ';
  const a = document.createElement('a');
  a.href = paper.file;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = '打开 PDF 原文';
  message.append(a);
}
function availableWidth() {
  const css = getComputedStyle(surface);
  return Math.max(180, surface.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight));
}
async function draw() {
  if (!doc) return;
  const seq = ++generation;
  task?.cancel();
  const targetPage = page;
  try {
    const source = await doc.getPage(targetPage);
    if (seq !== generation) return;
    const base = source.getViewport({scale:1});
    const width = Math.max(1, Math.floor(availableWidth() * Number(scale.value)));
    const view = source.getViewport({scale:width / base.width});
    const density = Math.min(devicePixelRatio || 1, 2, 2600 / Math.max(view.width, view.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(view.width * density));
    canvas.height = Math.max(1, Math.round(view.height * density));
    canvas.style.width = Math.round(view.width)+'px';
    canvas.style.height = Math.round(view.height)+'px';
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',paper.short+'，原文第 '+targetPage+' 页');
    task = source.render({canvas,canvasContext:canvas.getContext('2d'),viewport:view,transform:[density,0,0,density,0,0]});
    await task.promise;
    if (seq !== generation) return;
    sheet.replaceChildren(canvas);
    surface.scrollTo(0,0);
    message.textContent = '第 '+targetPage+' 页，共 '+doc.numPages+' 页';
    message.className = 'visually-hidden';
  } catch(error) {
    if (seq === generation && error.name !== 'RenderingCancelledException') fail();
  }
}
function turn(to) {
  if (!doc || to < 1 || to > doc.numPages) return;
  page = to;
  controls();
  draw();
}
back.addEventListener('click',()=>turn(page-1));
forward.addEventListener('click',()=>turn(page+1));
number.addEventListener('change',()=>turn(Number(number.value)));
scale.addEventListener('change',draw);
surface.addEventListener('keydown',event=>{
  if (event.key==='ArrowLeft'||event.key==='ArrowRight') {
    event.preventDefault();
    turn(page+(event.key==='ArrowRight'?1:-1));
  }
});
function resize() {
  const width = surface.clientWidth;
  if (width === lastWidth) return;
  lastWidth = width;
  clearTimeout(timer);
  timer = setTimeout(draw,100);
}
if ('ResizeObserver' in window) new ResizeObserver(resize).observe(surface);
else window.addEventListener('resize',resize);
try {
  const pdfjs = await import('./vendor/pdfjs/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdfjs/pdf.worker.min.mjs',import.meta.url).href;
  doc = await pdfjs.getDocument({url:paper.file,isEvalSupported:false,useSystemFonts:true}).promise;
  number.replaceChildren(...Array.from({length:doc.numPages},(_,i)=>new Option(String(i+1),String(i+1))));
  number.disabled=false;
  total.textContent='/ '+doc.numPages;
  controls();
  await draw();
} catch { fail(); }
