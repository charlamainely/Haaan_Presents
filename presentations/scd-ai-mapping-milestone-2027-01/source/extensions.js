/* === RESPONSIVE CANVAS === */
function fitCanvas(){document.documentElement.style.setProperty('--slide-scale',Math.min(innerWidth/1920,innerHeight/1080));}
addEventListener('resize',fitCanvas);fitCanvas();
/* === HASH NAVIGATION / enrich native runtime without replacing it === */
const nativeGoTo=goTo;
goTo=function(index){nativeGoTo(index);history.replaceState(null,'','#slide-'+(current+1));slides.forEach((s,i)=>{s.inert=i!==current;s.setAttribute('aria-hidden',i!==current?'true':'false');});document.getElementById('jump').value=current;counter.textContent=String(current+1).padStart(2,'0')+' / '+total;};
const jump=document.getElementById('jump');slides.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=String(i+1).padStart(2,'0')+' — '+s.querySelector('h1,h2').textContent;jump.appendChild(o);});jump.onchange=()=>goTo(Number(jump.value));
addEventListener('hashchange',()=>goTo(Math.max(0,Math.min(total-1,(parseInt(location.hash.replace('#slide-',''))||1)-1))));
goTo(Math.max(0,Math.min(total-1,(parseInt(location.hash.replace('#slide-',''))||1)-1)));
/* === OVERVIEW AND FULLSCREEN === */
const overview=document.getElementById('overview');
slides.forEach((s,i)=>{const b=document.createElement('button');const n=document.createElement('b');n.textContent=String(i+1).padStart(2,'0');b.append(n,document.createTextNode(s.querySelector('h1,h2').textContent));b.onclick=()=>{overview.close();goTo(i)};document.getElementById('overview-grid').appendChild(b);});
function toggleOverview(){if(overview.open)overview.close();else overview.showModal();}
async function fullscreen(){try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}catch(e){alert('Use your browser’s fullscreen command if fullscreen is unavailable.');}}
function toggleReview(){document.body.classList.toggle('review');}
/* === EDITABLE PRESENTER NOTES / explicit saved-file export === */
const notesDialog=document.getElementById('notesDialog');let notesIndex=0;
function openNotes(){notesIndex=current;const n=JSON.parse(slides[current].querySelector('.slide-notes').textContent);document.getElementById('note-title').textContent=String(current+1).padStart(2,'0')+' / '+n.title;document.getElementById('note-meta').textContent='Suggested presenter: '+n.presenter+' · '+n.estimatedSeconds+' seconds';document.getElementById('note-source').textContent=n.source;document.getElementById('note-editor').value=JSON.stringify(n,null,2);notesDialog.showModal();}
function saveNotes(){try{const n=JSON.parse(document.getElementById('note-editor').value);if(typeof n.title!=='string'||typeof n.script!=='string'||!Array.isArray(n.notes))throw new Error('Keep title, script and notes fields.');slides[notesIndex].querySelector('.slide-notes').textContent=JSON.stringify(n,null,2);try{localStorage.setItem('scd-ai-notes-v1-'+notesIndex,JSON.stringify(n));}catch(e){}notesDialog.close();}catch(e){alert('Notes were not saved: '+e.message);}}
slides.forEach((s,i)=>{try{const saved=localStorage.getItem('scd-ai-notes-v1-'+i);if(saved){JSON.parse(saved);s.querySelector('.slide-notes').textContent=saved;}}catch(e){}});
function downloadEdited(){const clone=document.documentElement.cloneNode(true);clone.querySelectorAll('.slide').forEach((s,i)=>{s.classList.toggle('active',i===0);s.removeAttribute('inert');s.removeAttribute('aria-hidden');});clone.querySelectorAll('dialog').forEach(d=>d.removeAttribute('open'));clone.querySelector('body').classList.remove('review');const url=URL.createObjectURL(new Blob(['<!DOCTYPE html>\n'+clone.outerHTML],{type:'text/html'}));const a=document.createElement('a');a.href=url;a.download='SCD-AI-Mapping-edited.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
/* Modal keyboard capture prevents underlying native slide controls. */
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')){if(e.key!=='Escape')e.stopImmediatePropagation();return;}if(e.target.matches('select,input,textarea,[contenteditable=true]')){e.stopImmediatePropagation();return;}if(e.altKey||e.ctrlKey||e.metaKey)return;const k=e.key.toLowerCase();if(k==='o')toggleOverview();if(k==='n')openNotes();if(k==='f')fullscreen();if(k==='r')toggleReview();},true);
document.addEventListener('wheel',e=>{if(document.querySelector('dialog[open]'))e.stopImmediatePropagation();},true);
