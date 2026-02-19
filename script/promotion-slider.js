export default class PromotionSlider {
  constructor(containerSelector) {
    this.wrapper = document.querySelector(containerSelector);
    if (!this.wrapper) return;

    this.container = this.wrapper.querySelector('#slidesContainer');
    this.prevBtn = this.wrapper.querySelector('#prevBtn');
    this.nextBtn = this.wrapper.querySelector('#nextBtn');
    this.dotsContainer = this.wrapper.querySelector('#dotsContainer');
    this.slides = this.wrapper.querySelectorAll('.slide');
    
    this.currentIndex = 0;
    this.totalSlides = this.slides.length;

    this.init();
  }

  init() {
    this.createDots();
    this.addEventListeners();
    this.update();
  }

  createDots() {
    this.slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('dot');
      dot.addEventListener('click', () => this.goTo(i));
      this.dotsContainer.appendChild(dot);
    });
    this.dots = this.wrapper.querySelectorAll('.dot');
  }

  addEventListeners() {
    this.nextBtn?.addEventListener('click', () => this.next());
    this.prevBtn?.addEventListener('click', () => this.prev());
    
    // Opcjonalnie: Obsługa klawiatury
    this.wrapper.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });
  }

  update() {
    // Przesunięcie slajdów
    this.container.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    
    // Aktualizacja kropel
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === this.currentIndex);
    });
  }

  next() {
    this.currentIndex = (this.currentIndex === this.totalSlides - 1) ? 0 : this.currentIndex + 1;
    this.update();
  }

  prev() {
    this.currentIndex = (this.currentIndex === 0) ? this.totalSlides - 1 : this.currentIndex - 1;
    this.update();
  }

  goTo(index) {
    this.currentIndex = index;
    this.update();
  }
}