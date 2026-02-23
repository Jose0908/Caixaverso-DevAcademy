"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
let listaCursos = [];
const buscarCursos = () => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield fetch('cursos.json');
    const data = yield response.json();
    return data.cursos;
});
const criarCardCurso = (curso) => {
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
const renderizarCursos = (cursos) => {
    const container = document.getElementById("cursos");
    if (!container)
        return;
    container.innerHTML = ""; // limpa antes de renderizar
    cursos.forEach(curso => {
        const card = criarCardCurso(curso);
        container.appendChild(card);
    });
};
const configurarBusca = () => {
    const input = document.getElementById("procurar-cursos");
    input.addEventListener("input", () => {
        const termo = input.value.toLowerCase();
        const cursosFiltrados = listaCursos.filter(curso => curso.titulo.toLowerCase().includes(termo) ||
            curso.tag.toLowerCase().includes(termo) ||
            curso.nivel.toLowerCase().includes(termo));
        renderizarCursos(cursosFiltrados);
    });
};
const configurarMenuHamburger = () => {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");
    hamburger === null || hamburger === void 0 ? void 0 : hamburger.addEventListener("click", () => {
        navLinks === null || navLinks === void 0 ? void 0 : navLinks.classList.toggle("active");
    });
};
const main = () => __awaiter(void 0, void 0, void 0, function* () {
    configurarMenuHamburger(); // ativa menu hamburger
    listaCursos = yield buscarCursos();
    renderizarCursos(listaCursos); // renderiza todos inicialmente
    configurarBusca(); // ativa busca
});
main();
