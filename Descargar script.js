const certs = [
['Análisis Exploratorio de Datos en Python','SENA · 2025','datos','analisis-exploratorio-python.pdf'],
['Analítica de Datos para Procesos Logísticos','SENA · 2025','datos','analitica-procesos-logisticos.pdf'],
['Auditoría Informática: Conceptualización','SENA · 2025','datos','auditoria-informatica.pdf'],
['Habilidades Cognitivas en Matemáticas','SENA · 2025','matematicas','habilidades-matematicas.pdf'],
['Habilidades para la Vida','SENA · 2025','matematicas','habilidades-vida.pdf'],
['Curso Internacional de Educación y Ciencia','Universidad de Cartagena · 2024','matematicas','educacion-ciencia.pdf'],
['Matemáticas Financieras','UdeCataluña · 2026','matematicas','matematicas-financieras.pdf'],
['AutoCAD 2D','SENA · 2020','tecnica','autocad-2d.pdf'],
['AutoCAD 3D','SENA · 2020','tecnica','autocad-3d.pdf'],
['Modelado en 3D con SketchUp','SENA · 2020','tecnica','sketchup.pdf'],
['Interpretación de Planos Arquitectónicos','SENA · 2019','tecnica','planos-arquitectonicos.pdf'],
['Códigos y Normas de Soldadura','SENA · 2019','tecnica','normas-soldadura.pdf']
];
const grid=document.getElementById('certgrid');
function render(filter){
 grid.replaceChildren();
 certs.filter(c=>filter==='todos'||c[2]===filter).forEach(c=>{
  const card=document.createElement('article');card.className='cert';
  const badge=document.createElement('span');badge.className='badge';badge.textContent=c[2]==='datos'?'DATOS Y TECNOLOGÍA':c[2]==='matematicas'?'MATEMÁTICAS Y GESTIÓN':'FORMACIÓN TÉCNICA';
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
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
