
const certs = [
    [
        'Análisis Exploratorio de Datos en Python',
        'SENA · 2025',
        'datos',
        'Certificado - Analisis exploratorio de datos en Python.pdf'
    ],
    [
        'Analítica de Datos para Procesos Logísticos',
        'SENA · 2025',
        'datos',
        'Certificado - Analisis de adtos para procesos logisticos.pdf'
    ],
    [
        'Auditoría Informática: Conceptualización',
        'SENA · 2025',
        'datos',
        'Certificado - Auditoria Informatica.pdf'
    ],
    [
        'Power BI',
        'Formación complementaria',
        'datos',
        'Certificado - Power BI.pdf'
    ],
    [
        'Habilidades Cognitivas en Matemáticas',
        'SENA · 2025',
        'matematicas',
        'Certificado - Habilidades cognitivas en matematicas.pdf'
    ],
    [
        'Habilidades para la Vida',
        'SENA · 2025',
        'matematicas',
        'Certificado - Hab. para la vida.pdf'
    ],
    [
        'Educación y Ciencia',
        'Universidad de Cartagena · 2024',
        'matematicas',
        'Certificado - Eduacion y ciencia.pdf'
    ],
    [
        'Divulgación Científica',
        'Formación complementaria',
        'matematicas',
        'Certificado - Divulgacion Cientifia.pdf'
    ],
    [
        'Universidad del Valle',
        'Certificado académico',
        'matematicas',
        'Certificado - Univalle.pdf'
    ],
    [
        'XV Escuela Internacional de Matemáticas',
        'Certificado académico',
        'matematicas',
        'Certificado - XV Escuela de Matematicas.pdf'
    ],
    [
        'CONASIE',
        'Certificado académico',
        'matematicas',
        'Certificado CONASIE.pdf'
    ],
    [
        'Universidad Tecnológica de Pereira',
        'Certificado académico',
        'matematicas',
        'Certificado UTP.pdf'
    ],
    [
        'Técnico en Manejo Ambiental',
        'SENA',
        'tecnica',
        'Certificado - Tec. Manejo Ambiental.pdf'
    ]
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
