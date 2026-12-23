const certs = [
['Power BI','Santander Open Academy · dic. 2026','datos','power-bi.pdf'],
['Matemática Financiera','UdeCataluña · dic. 2026','matematicas','matematica-financiera.pdf'],
['Análisis Exploratorio de Datos en Python','SENA · dic. 2025','datos','analisis-exploratorio-python.pdf'],
['Analítica de Datos para Procesos Logísticos','SENA · dic. 2025','datos','analitica-procesos-logisticos.pdf'],
['Auditoría Informática: Conceptualización','SENA · dic. 2025','datos','auditoria-informatica.pdf'],
['Habilidades Cognitivas en Matemáticas','SENA · dic. 2025','matematicas','habilidades-matematicas.pdf'],
['Curso Internacional de Educación y Ciencia','Universidad de Cartagena · jul. 2024','matematicas','educacion-ciencia.pdf'],
['Habilidades para la Vida','SENA · dic. 2025','matematicas','habilidades-vida.pdf']
];
const grid=document.getElementById('certgrid');
function render(filter){
 if(!grid)return;
 grid.replaceChildren();
 certs.filter(c=>filter==='todos'||c[2]===filter).forEach(c=>{
  const card=document.createElement('article');card.className='cert';
  const badge=document.createElement('span');badge.className='badge';badge.textContent=c[2]==='datos'?'DATOS Y TECNOLOGÍA':'MATEMÁTICAS Y GESTIÓN';
  const title=document.createElement('h3');title.textContent=c[0];
  const meta=document.createElement('p');meta.textContent=c[1];
  const link=document.createElement('a');link.href='certificados/'+c[3];link.target='_blank';link.rel='noopener';link.textContent='Consultar certificado ↗';
  card.append(badge,title,meta,link);grid.append(card);
 });
}
render('todos');
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
 button.classList.add('active');render(button.dataset.filter);
}));
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
