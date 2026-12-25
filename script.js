
document.addEventListener('DOMContentLoaded', () => {

    console.log('Portafolio: script.js iniciado');

    const certs = [
        ['Análisis Exploratorio de Datos en Python', 'SENA · 2025', 'datos', 'Certificado - Analisis exploratorio de datos en Python.pdf'],
        ['Analítica de Datos para Procesos Logísticos', 'SENA · 2025', 'datos', 'Certificado - Analisis de adtos para procesos logisticos.pdf'],
        ['Auditoría Informática: Conceptualización', 'SENA · 2025', 'datos', 'Certificado - Auditoria Informatica.pdf'],
        ['Power BI', 'Formación complementaria', 'datos', 'Certificado - Power BI.pdf'],

        ['Habilidades Cognitivas en Matemáticas', 'SENA · 2025', 'matematicas', 'Certificado - Habilidades cognitivas en matematicas.pdf'],
        ['Habilidades para la Vida', 'SENA · 2025', 'matematicas', 'Certificado - Hab. para la vida.pdf'],
        ['Educación y Ciencia', 'Universidad de Cartagena · 2024', 'matematicas', 'Certificado - Eduacion y ciencia.pdf'],
        ['Divulgación Científica', 'Formación complementaria', 'matematicas', 'Certificado - Divulgacion Cientifia.pdf'],
        ['Universidad del Valle', 'Certificado académico', 'matematicas', 'Certificado - Univalle.pdf'],
        ['XV Escuela Internacional de Matemáticas', 'Certificado académico', 'matematicas', 'Certificado - XV Escuela de Matematicas.pdf'],
        ['CONASIE', 'Certificado académico', 'matematicas', 'Certificado CONASIE.pdf'],
        ['Universidad Tecnológica de Pereira', 'Certificado académico', 'matematicas', 'Certificado UTP.pdf'],

        ['Técnico en Manejo Ambiental', 'SENA', 'tecnica', 'Certificado - Tec. Manejo Ambiental.pdf']
    ];

    const grid = document.getElementById('certgrid');

    // Comprobar que existe el contenedor.
    if (!grid) {
        console.error('ERROR: No existe el elemento #certgrid en el HTML.');
        return;
    }

    function render(filter = 'todos') {

        grid.replaceChildren();

        const filtered = certs.filter(cert =>
            filter === 'todos' || cert[2] === filter
        );

        filtered.forEach(cert => {

            const card = document.createElement('article');
            card.className = 'cert';

            const badge = document.createElement('span');
            badge.className = 'badge';

            badge.textContent = {
                datos: 'DATOS Y TECNOLOGÍA',
                matematicas: 'MATEMÁTICAS Y GESTIÓN',
                tecnica: 'FORMACIÓN TÉCNICA'
            }[cert[2]];

            const title = document.createElement('h3');
            title.textContent = cert[0];

            const meta = document.createElement('p');
            meta.textContent = cert[1];

            const link = document.createElement('a');
            link.href = 'certificados/' + encodeURIComponent(cert[3]);
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = 'Consultar certificado ↗';

            card.append(badge, title, meta, link);
            grid.appendChild(card);
        });

        console.log(`Certificados mostrados: ${filtered.length}`);
    }

    // Mostrar certificados inicialmente.
    render();

    // Filtros.
    document.querySelectorAll('.filter').forEach(button => {
        button.addEventListener('click', () => {

            document.querySelectorAll('.filter').forEach(b =>
                b.classList.remove('active')
            );

            button.classList.add('active');
            render(button.dataset.filter);
        });
    });

    // Menú de navegación.
    const menu = document.getElementById('menu');
    const nav = document.getElementById('nav');

    if (menu && nav) {
        menu.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            menu.setAttribute('aria-expanded', String(open));
        });

        nav.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                nav.classList.remove('open');
                menu.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Año del footer.
    const year = document.getElementById('year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
