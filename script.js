const meutoggle = document.getElementById("switch");
meutoggle.addEventListener('change', () => {
    document.documentElement.classList.toggle('darkmode');
})

// Animação de Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar todos os elementos com classe scroll-animation quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.scroll-animation');
    elements.forEach(element => {
        observer.observe(element);
    });
});    