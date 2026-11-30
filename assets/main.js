// Перемикач мов
document.addEventListener('DOMContentLoaded', () => {
  const langButtons = document.querySelectorAll('.lang-btn');

  langButtons.forEach(button => {
    button.addEventListener('click', () => {
      langButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selectedLang = button.getAttribute('data-lang');
      document.documentElement.setAttribute('lang', selectedLang);
      
      console.log(`Обрано мову: ${selectedLang.toUpperCase()}`);
    });
  });

  // Кнопка наверх
  const scrollTopBtn = document.getElementById('scrollToTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  //

  // Інтерактивні картки, портрети та затемнення
  const interactiveCards = document.querySelectorAll('.interactive-card');
  const floatingContainer = document.getElementById('floatingContainer');
  const floatingImg = document.getElementById('floatingImg');
  let activeCard = null;
  let deactivateTimer = null;

  // Підготовка зображень і текстових плашок
  interactiveCards.forEach((card) => {
    const defaultImg = card.getAttribute('data-img');
    if (defaultImg) {
      card.style.backgroundImage = `url("${defaultImg}")`;
    }

    const innerContainer = card.querySelector('.card-inner-content');
    const textsJson = card.getAttribute('data-texts');

    if (textsJson && innerContainer) {
      try {
        const textsArray = JSON.parse(textsJson);
        innerContainer.replaceChildren();

        textsArray.forEach((text) => {
          const badge = document.createElement('span');
          badge.className = 'badge-text';
          badge.textContent = text;
          innerContainer.appendChild(badge);
        });
      } catch (error) {
        console.error('Помилка парсингу текстів для картки:', error);
      }
    }
  });

  function activateCard(card) {
    if (!card) return;
    if (deactivateTimer) {
      clearTimeout(deactivateTimer);
      deactivateTimer = null;
    }
    if (activeCard === card) return;

    if (activeCard) {
      activeCard.classList.remove('active-hover-card');
    }

    activeCard = card;
    activeCard.classList.add('active-hover-card');
    document.body.classList.add('dimmed');

    const portraitSrc =
      card.getAttribute('data-hover-img') || card.getAttribute('data-img');

    if (portraitSrc && floatingImg && floatingContainer) {
      // Перемещаем изображение в активный раздел: absolute привязывается к нему.
      const activeSection = card.closest('.interactive-section');
      if (activeSection && floatingContainer.parentElement !== activeSection) {
        activeSection.appendChild(floatingContainer);
      }

      // Карточки 1 и 3 показывают портрет слева, 2 и 4 — справа.
      const cardsInGrid = Array.from(card.parentElement.querySelectorAll('.interactive-card'));
      const cardIndex = cardsInGrid.indexOf(card);
      floatingContainer.classList.remove('floating-left', 'floating-right');
      floatingContainer.classList.add(cardIndex % 2 === 0 ? 'floating-left' : 'floating-right');

      floatingImg.src = portraitSrc;
      floatingContainer.classList.add('visible');
    } else if (floatingContainer) {
      floatingContainer.classList.remove('visible');
    }
  }

  function deactivateCard() {
    if (!activeCard) return;

    activeCard.classList.remove('active-hover-card');
    activeCard = null;
    document.body.classList.remove('dimmed');

    if (floatingContainer) {
      floatingContainer.classList.remove('visible');
    }
  }

  // Делегування подій запобігає миготінню при переході між картками.
  document.addEventListener('pointerover', (event) => {
    const card = event.target.closest?.('.interactive-card');
    if (card) activateCard(card);
  });

  document.addEventListener('pointerout', (event) => {
    const card = event.target.closest?.('.interactive-card');
    if (!card || card.contains(event.relatedTarget)) return;

    const nextCard = event.relatedTarget?.closest?.('.interactive-card');
    if (nextCard) {
      activateCard(nextCard);
    } else {
      // Невелика затримка дає змогу перейти через проміжок між картками
      // без короткочасного вимкнення затемнення.
      deactivateTimer = setTimeout(() => {
        deactivateCard();
        deactivateTimer = null;
      }, 80);
    }
  });

  // Підтримка клавіатурної навігації
  document.addEventListener('focusin', (event) => {
    const card = event.target.closest?.('.interactive-card');
    if (card) activateCard(card);
  });

  document.addEventListener('focusout', (event) => {
    if (activeCard && !activeCard.contains(event.relatedTarget)) {
      deactivateCard();
    }
  });
});


document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.getElementById('silhouetteWrapper');
    const container = document.getElementById('phrasesContainer');

    if (!wrapper || !container) return;

    const phrases = [
        "успіх", "ти зможеш", "все не так легко", "крок за кроком",
        "йди до мети", "помилки - це досвід", "вір у себе", 
        "розвивайся щодня", "твори своє майбутнє", "натхнення",
        "наполегливість", "дій!", "сміливість", "аналізуй", 
        "фокус", "усвідомленість", "впевненість", "перемагай"
    ];

    const positions = [
        { top: '15%', left: '8%' },
        { top: '28%', left: '2%' },
        { top: '42%', left: '6%' },
        { top: '56%', left: '12%' },
        { top: '70%', left: '8%' },
        { top: '82%', left: '10%' },
        { top: '22%', left: '22%' },
        { top: '48%', left: '18%' },
        { top: '65%', left: '22%' },
        
        { top: '15%', right: '8%' },
        { top: '28%', right: '2%' },
        { top: '42%', right: '6%' },
        { top: '56%', right: '12%' },
        { top: '70%', right: '8%' },
        { top: '82%', right: '15%' },
        { top: '22%', right: '22%' },
        { top: '48%', right: '18%' },
        { top: '65%', right: '22%' }
    ];

    phrases.forEach((text, index) => {
        const span = document.createElement('span');
        span.className = 'floating-phrase';
        span.textContent = text;
        
        const pos = positions[index];
        if (pos.top) span.style.top = pos.top;
        if (pos.left) span.style.left = pos.left;
        if (pos.right) span.style.right = pos.right;

        span.style.transitionDelay = `${index * 0.03}s`;

        container.appendChild(span);
    });
});


// Фільтрація історій та чергування фото/тексту на сторінці stories.html
document.addEventListener('DOMContentLoaded', () => {
  const pills = document.querySelectorAll('#storiesCategoryBar .cat-pill');
  const rows = document.querySelectorAll('#storiesFeed .story-row');

  if (!pills.length || !rows.length) return;

  function applyAlternatingLayout() {
    let visibleIndex = 0;
    rows.forEach((row) => {
      const isHidden = row.style.display === 'none';
      row.classList.remove('is-reversed');
      if (!isHidden) {
        // 0-й видимий: праворуч фото, ліворуч текст; 1-й видимий: ліворуч фото, праворуч текст
        if (visibleIndex % 2 === 1) {
          row.classList.add('is-reversed');
        }
        visibleIndex++;
      }
    });
  }

  function filterStories(category) {
    pills.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-cat') === category);
    });

    rows.forEach((row) => {
      const cats = (row.getAttribute('data-categories') || '').split(/\s+/);
      if (category === 'all' || cats.includes(category)) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });

    applyAlternatingLayout();
  }

  pills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedCat = btn.getAttribute('data-cat');
      filterStories(selectedCat);
    });
  });

  const initialHash = window.location.hash.replace('#', '');
  const validHashCats = ['design', 'tech', 'business', 'impact'];
  if (validHashCats.includes(initialHash)) {
    filterStories(initialHash);
  } else {
    applyAlternatingLayout();
  }
});

