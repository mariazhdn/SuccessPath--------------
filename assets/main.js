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
      // Верхній купол над головою
      'твій шлях', 'віра в результат', 'велика мета', 'дисципліна', 'новий рівень',
      // Ліва сторона
      'успіх', 'ти зможеш', 'все не так легко', 'крок за кроком',
      'йди до мети', 'помилки - це досвід', 'вір у себе',
      'розвивайся щодня', 'твори своє майбутнє',
      // Права сторона
      'натхнення', 'наполегливість', 'дій!', 'сміливість', 'аналізуй',
      'фокус', 'усвідомленість', 'впевненість', 'перемагай'
    ];

    const phrasesEn = [
      // Top arc above the head
      'your path', 'trust the process', 'big vision', 'discipline', 'next level',
      // Left side
      'success', 'you can do it', 'it’s not that easy', 'step by step',
      'go toward your goal', 'mistakes are experience', 'believe in yourself',
      'grow every day', 'create your future',
      // Right side
      'inspiration', 'persistence', 'act!', 'courage', 'analyze',
      'focus', 'mindfulness', 'confidence', 'win'
    ];

    const desktopPositions = [
      // Верхній купол (заповнює пустий верх)
      { top: '6%', left: '24%' },
      { top: '5%', left: '44%' },
      { top: '6%', right: '24%' },
      { top: '13%', left: '34%' },
      { top: '13%', right: '34%' },

      // Ліва сторона
      { top: '14%', left: '6%' },
      { top: '24%', left: '16%' },
      { top: '31%', left: '3%' },
      { top: '41%', left: '13%' },
      { top: '49%', left: '4%' },
      { top: '59%', left: '14%' },
      { top: '68%', left: '5%' },
      { top: '77%', left: '15%' },
      { top: '86%', left: '7%' },

      // Права сторона
      { top: '14%', right: '6%' },
      { top: '24%', right: '16%' },
      { top: '31%', right: '3%' },
      { top: '41%', right: '13%' },
      { top: '49%', right: '4%' },
      { top: '59%', right: '14%' },
      { top: '68%', right: '5%' },
      { top: '77%', right: '15%' },
      { top: '86%', right: '7%' }
    ];

    const mobilePositions = [
      // Верхній купол на мобільному / планшеті
      { top: '5%', left: '14%' },
      { top: '4%', left: '40%' },
      { top: '5%', right: '14%' },
      { top: '12%', left: '27%' },
      { top: '12%', right: '27%' },

      // Ліва сторона
      { top: '19%', left: '4%' },
      { top: '27%', left: '15%' },
      { top: '35%', left: '3%' },
      { top: '44%', left: '12%' },
      { top: '53%', left: '4%' },
      { top: '62%', left: '11%' },
      { top: '71%', left: '4%' },
      { top: '80%', left: '10%' },
      { top: '88%', left: '5%' },

      // Права сторона
      { top: '19%', right: '4%' },
      { top: '27%', right: '15%' },
      { top: '35%', right: '3%' },
      { top: '44%', right: '12%' },
      { top: '53%', right: '4%' },
      { top: '62%', right: '11%' },
      { top: '71%', right: '4%' },
      { top: '80%', right: '10%' },
      { top: '88%', right: '5%' }
    ];

    const phrases = document.documentElement.lang === 'en' ? phrasesEn : phrasesUk;
    const phraseElements = [];

    function applyPhrasePositions() {
      const activePositions = window.innerWidth <= 768 ? mobilePositions : desktopPositions;
      phraseElements.forEach((span, index) => {
        const pos = activePositions[index];
        if (!pos) return;
        span.style.top = pos.top || '';
        span.style.left = pos.left || '';
        span.style.right = pos.right || '';
      });
    }

    phrases.forEach((text) => {
      const span = document.createElement('span');
      span.className = 'floating-phrase';
      span.textContent = text;
      phraseElements.push(span);
      container.appendChild(span);
    });

    applyPhrasePositions();
    window.addEventListener('resize', applyPhrasePositions);

    wrapper.addEventListener('pointerenter', () => {
      phraseElements.forEach((span, index) => {
        span.style.transitionDelay = `${index * 0.02}s`;
      });
    });

    wrapper.addEventListener('pointerleave', () => {
      phraseElements.forEach((span) => {
        span.style.transitionDelay = '0s';
      });
      if (isTouchOrMobile()) {
        wrapper.classList.remove('is-active');
      }
    });

    wrapper.addEventListener('click', () => {
      if (isTouchOrMobile()) {
        const willActivate = !wrapper.classList.contains('is-active');
        phraseElements.forEach((span, index) => {
          span.style.transitionDelay = willActivate ? `${index * 0.02}s` : '0s';
        });
        wrapper.classList.toggle('is-active', willActivate);
      }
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
