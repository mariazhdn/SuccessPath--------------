document.addEventListener('DOMContentLoaded', () => {
  // Бургер-меню для мобільних пристроїв
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNavDrawer');
  const navBackdrop = document.getElementById('navBackdrop');

  function setMenuState(isOpen) {
    if (!burgerBtn || !mobileNav) return;
    burgerBtn.classList.toggle('is-open', isOpen);
    mobileNav.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
    burgerBtn.setAttribute('aria-label', isOpen ? 'Закрити меню' : 'Відкрити меню');
  }

  if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = !mobileNav.classList.contains('is-open');
      setMenuState(isOpen);
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => setMenuState(false));
    }

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setMenuState(false);
        burgerBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && mobileNav.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  }

  // Кнопка наверх
  const scrollTopBtn = document.getElementById('scrollToTopBtn');

  if (scrollTopBtn) {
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
  }

  // Інтерактивні картки, портрети та затемнення
  const interactiveCards = document.querySelectorAll('.interactive-card');
  const floatingContainer = document.getElementById('floatingContainer');
  const floatingImg = document.getElementById('floatingImg');
  const isTouchOrMobile = () => window.matchMedia('(max-width: 768px), (hover: none)').matches;
  let activeCard = null;
  let deactivateTimer = null;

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
    if (!card || isTouchOrMobile()) return;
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
      const activeSection = card.closest('.interactive-section');
      if (activeSection && floatingContainer.parentElement !== activeSection) {
        activeSection.appendChild(floatingContainer);
      }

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

  document.addEventListener('pointerover', (event) => {
    if (isTouchOrMobile()) return;
    const card = event.target.closest?.('.interactive-card');
    if (card) activateCard(card);
  });

  document.addEventListener('pointerout', (event) => {
    if (isTouchOrMobile()) return;
    const card = event.target.closest?.('.interactive-card');
    if (!card || card.contains(event.relatedTarget)) return;

    const nextCard = event.relatedTarget?.closest?.('.interactive-card');
    if (nextCard) {
      activateCard(nextCard);
    } else {
      deactivateTimer = setTimeout(() => {
        deactivateCard();
        deactivateTimer = null;
      }, 80);
    }
  });

  document.addEventListener('focusin', (event) => {
    if (isTouchOrMobile()) return;
    const card = event.target.closest?.('.interactive-card');
    if (card) activateCard(card);
  });

  document.addEventListener('focusout', (event) => {
    if (activeCard && !activeCard.contains(event.relatedTarget)) {
      deactivateCard();
    }
  });

  // Фрази навколо силуету на головній сторінці
  const wrapper = document.getElementById('silhouetteWrapper');
  const container = document.getElementById('phrasesContainer');

  if (wrapper && container) {
    const phrasesUk = [
      'успіх', 'ти зможеш', 'все не так легко', 'крок за кроком',
      'йди до мети', 'помилки - це досвід', 'вір у себе',
      'розвивайся щодня', 'твори своє майбутнє', 'натхнення',
      'наполегливість', 'дій!', 'сміливість', 'аналізуй',
      'фокус', 'усвідомленість', 'впевненість', 'перемагай'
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

    const phrasesEn = [
      'success', 'you can do it', 'it’s not that easy', 'step by step',
      'go toward your goal', 'mistakes are experience', 'believe in yourself',
      'grow every day', 'create your future', 'inspiration',
      'persistence', 'act!', 'courage', 'analyze',
      'focus', 'mindfulness', 'confidence', 'win'
    ];
    const phrases = document.documentElement.lang === 'en' ? phrasesEn : phrasesUk;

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
  }

  // Фільтрація та чергування фото/тексту на сторінках stories / mistakes / skills
  const pills = document.querySelectorAll('#storiesCategoryBar .cat-pill');
  const rows = document.querySelectorAll('#storiesFeed .story-row');

  if (pills.length && rows.length) {
    function applyAlternatingLayout() {
      let visibleIndex = 0;
      rows.forEach((row) => {
        const isHidden = row.style.display === 'none';
        row.classList.remove('is-reversed');
        if (!isHidden) {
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
    const validHashCats = ['design', 'tech', 'business', 'impact', 'crisis', 'leadership', 'mindset'];
    if (validHashCats.includes(initialHash)) {
      filterStories(initialHash);
    } else {
      applyAlternatingLayout();
    }
  }
});
