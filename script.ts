interface Curso {
    titulo: string;
    tag: string;
    duracao: number;
    nivel: string;
}

let listaCursos: Curso[] = []; 

const buscarCursos = async (): Promise<Curso[]> => {
    const response = await fetch('cursos.json');
    const data = await response.json();
    return data.cursos;
};

const criarCardCurso = (curso: Curso): HTMLElement => {
    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
        <div class="card-header">
            <span class="nivel">${curso.nivel}</span>
        </div>

        <h3 class="titulo">${curso.titulo}</h3>

        <p class="descricao">${curso.tag}</p>

        <button class="btn-saber-mais">
            Saber mais
        </button>
    `;

    return card;
};

const renderizarCursos = (cursos: Curso[]) => {
    const container = document.getElementById("cursos");
    if (!container) return;

    container.innerHTML = ""; // limpa antes de renderizar

    cursos.forEach(curso => {
        const card = criarCardCurso(curso);
        container.appendChild(card);
    });
};

const configurarBusca = () => {
    const input = document.getElementById("procurar-cursos") as HTMLInputElement;

    input.addEventListener("input", () => {
        const termo = input.value.toLowerCase();

        const cursosFiltrados = listaCursos.filter(curso =>
            curso.titulo.toLowerCase().includes(termo) ||
            curso.tag.toLowerCase().includes(termo) ||
            curso.nivel.toLowerCase().includes(termo)
        );

        renderizarCursos(cursosFiltrados);
    });
};

const configurarMenuHamburger = () => {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    hamburger?.addEventListener("click", () => {
        navLinks?.classList.toggle("active");
    });
};

const main = async () => {
    configurarMenuHamburger(); // ativa menu hamburger
    listaCursos = await buscarCursos();

    renderizarCursos(listaCursos); // renderiza todos inicialmente
    configurarBusca();             // ativa busca
};

main();