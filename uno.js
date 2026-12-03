document.addEventListener('DOMContentLoaded', () => {
  // 1. Año automático en el pie de página
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Lógica corregida del Carrusel de Imágenes
  const track = document.getElementById('carouselTrack');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const slides = document.querySelectorAll('.carousel-slide');
  let currentIndex = 0;
  const totalSlides = slides.length;

  function updateCarousel() {
    if (track && totalSlides > 0) {
      // Mueve el carrusel en porcentajes exactos según el índice activo
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
  }

  if (btnNext) {
    btnNext.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      // Avanza a la siguiente; si llega al final, vuelve a la primera (0)
      currentIndex = (currentIndex + 1) % totalSlides;
      updateCarousel();
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      // Retrocede a la anterior; si está en la primera (0), salta a la última
      currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      updateCarousel();
    });
  }

  // 3. Efecto al deslizar (Scroll Reveal) aplicado a los marcos
  const observerOptions = {
    threshold: 0.15
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.scroll-effect').forEach(el => {
    scrollObserver.observe(el);
  });
});

// 4. Funciones globales para abrir y cerrar fotos a pantalla completa
window.openModal = (src) => {
  const modal = document.getElementById('imgModal');
  const modalImg = document.getElementById('modalImg');
  if (modal && modalImg) {
    modalImg.src = src;
    modal.classList.remove('hidden');
  }
};

window.closeModal = () => {
  const modal = document.getElementById('imgModal');
  if (modal) {
    modal.classList.add('hidden');
  }
};