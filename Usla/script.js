document.addEventListener('DOMContentLoaded', () => {
  // --- ДАННЫЕ ПРОЕКТОВ ДЛЯ МОДАЛЬНОГО ОКНА ---
  const projectDetails = {
    1: {
      title: 'Worn Stone & Moss',
      category: 'Textures for 3D',
      description:
        'A set of 4 seamless PBR textures created for an ancient ruins environment. Hand-sculpted stone blocks, moss overlays, and subtle dampness maps. Delivered in 4K resolution with full metallic/roughness workflow.',
      image: 'photos/project-1.jpg',
      bgColor: '#c4b5a5'
    },
    2: {
      title: 'Liquid Transitions',
      category: 'Motion Graphics',
      description:
        'A fluid 2D animation loop designed as an opener for an electronic music festival. Smooth morphing shapes, vibrant colour shifts, and a hypnotic rhythm that reflects the festival’s experimental vibe.',
      image: 'photos/project-2.jpg',
      bgColor: '#b8a9c9'
    },
    3: {
      title: 'Aetherborne',
      category: 'Concept',
      description:
        'World-building concept for a floating-island fantasy universe. Includes hero character sketches, environmental mood paintings, and a style guide for a potential animated series or game.',
      image: 'photos/project-3.jpg',
      bgColor: '#bcc8d4'
    },
    4: {
      title: 'Atelier Mono',
      category: 'Web Design',
      description:
        'A minimalist online portfolio for a fine art photographer. The design uses a strict monochrome palette with subtle grid-based layouts, putting all focus on the large-format photographs.',
      image: 'photos/project-4.jpg',
      bgColor: '#d5d5d5'
    },
    5: {
      title: 'Oxidized Copper',
      category: 'Textures for 3D',
      description:
        'Procedural and hand-painted copper material with realistic verdigris patina. Optimized for architectural visualizations, includes roughness and height maps for stunning close-ups.',
      image: 'photos/project-5.jpg',
      bgColor: '#c2a78d'
    },
    6: {
      title: 'Pulse Infographics',
      category: 'Motion Graphics',
      description:
        'Data-driven motion graphics for a fintech explainer video. Clean, geometric shapes animate in sync with voiceover, making complex statistics accessible and visually engaging.',
      image: 'photos/project-6.jpg',
      bgColor: '#d4a9a9'
    },
    7: {
      title: 'Neon Bazaar',
      category: 'Concept',
      description:
        'Cyberpunk marketplace environment. Keyframe illustrations explore lighting, vendor stalls, and crowd flow. A complete visual blueprint for a short film or game level.',
      image: 'photos/project-7.jpg',
      bgColor: '#a8b8c4'
    },
    8: {
      title: 'Ceramica Studio',
      category: 'Web Design',
      description:
        'E-commerce design for an artisanal pottery brand. Earthy tones, product-first layout, and a smooth shopping experience that feels as tactile as the ceramics themselves.',
      image: 'photos/project-8.jpg',
      bgColor: '#e0ddd8'
    }
  };

  // --- ФИЛЬТРАЦИЯ ПРОЕКТОВ ---
  const filterButtons = document.querySelectorAll('.filter-tag');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Обновить активную кнопку
      filterButtons.forEach(btn => btn.classList.remove('filter-tag--active'));
      button.classList.add('filter-tag--active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- МОДАЛЬНОЕ ОКНО ---
  const modalOverlay = document.getElementById('modalOverlay');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalClose = document.getElementById('modalClose');

  function openModal(projectId) {
    const data = projectDetails[projectId];
    if (!data) return;

    modalImage.style.backgroundImage = `url('${data.image}')`;
    modalImage.style.backgroundColor = data.bgColor || '#d5d5d5';
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    modalOverlay.classList.add('modal-overlay--visible');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('modal-overlay--visible');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Клик по карточке проекта
  document.getElementById('projectGrid').addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    const id = card.getAttribute('data-id');
    if (id) openModal(id);
  });

  // Кнопка закрытия
  modalClose.addEventListener('click', closeModal);

  // Закрытие по оверлею
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Закрытие по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('modal-overlay--visible')) {
      closeModal();
    }
  });
});