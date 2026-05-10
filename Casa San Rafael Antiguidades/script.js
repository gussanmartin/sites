/**
 * script.js
 * Lógica de interações contemplativas e suaves para o site de antiguidades.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Scroll Suave para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Inicialização do Intersection Observer para revelação suave das seções
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe que dispara a animação CSS
                entry.target.classList.add('is-visible');
                // Uma vez revelado, não precisa observar mais (opcional, manter caso queira re-animar)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seleciona todos os elementos que devem aparecer suavemente
    const elementsToReveal = document.querySelectorAll('.reveal-on-scroll');
    elementsToReveal.forEach(el => revealObserver.observe(el));

    // Efeito de Paralaxe Simples para a Peça em Foco
    const focusImg = document.querySelector('.focus-img');
    const focusSection = document.querySelector('.piece-focus');

    if (focusImg && focusSection) {
        window.addEventListener('scroll', () => {
            // Verifica se a seção está visível na tela
            const rect = focusSection.getBoundingClientRect();
            const viewHeight = Math.max(document.documentElement.clientHeight, window.innerHeight);
            
            if (rect.top <= viewHeight && rect.bottom >= 0) {
                // Calcula a porcentagem do scroll relativo à seção
                const scrollPercent = (viewHeight - rect.top) / (viewHeight + rect.height);
                // Move a imagem levemente baseada no scroll (parallax)
                // Usaremos um deslocamento suave de -10% até 10%
                const yPos = -10 + (scrollPercent * 20);
                focusImg.style.transform = `translateY(${yPos}%)`;
            }
        });
    }
});
