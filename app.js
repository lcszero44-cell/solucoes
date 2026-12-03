(() => {
  const WHATSAPP_NUMBER = '5534991029433';

  const painSummaryMap = {
    whatsapp: 'Atendimento Lento no WhatsApp → Agente de IA 24h',
    pix: 'Agenda Bagunçada & Calotes → Agendamento Online + Pix Automático',
    dashboard: 'Planilhas & Financeiro no Braço → Dashboard em Tempo Real + Auditoria',
    site: 'Empresa Sem Site ou Presença Fraca → Site Profissional de Alta Conversão',
    operacoes: 'RH, Logística & Operações Repetitivas → Automação Sob Medida',
  };

  const state = {
    projectType: 'Automação WhatsApp',
    segment: 'Comércio Local (Barbearia, Loja, Restaurante, Oficina)',
    referenceProject: '',
    note: '',
  };

  const painCards = document.querySelectorAll('.pain-card');
  const selectedPainTitle = document.getElementById('selected-pain-title');
  const selectedPainLink = document.getElementById('selected-pain-link');

  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const pickProjectButtons = document.querySelectorAll('.btn-link-sim');

  const simTypeButtons = document.querySelectorAll('.sim-option');
  const simSegmentButtons = document.querySelectorAll('.sim-pill');
  const simNoteInput = document.getElementById('sim-note');
  const simPreviewText = document.getElementById('sim-preview-text');
  const simWhatsappBtn = document.getElementById('sim-whatsapp-btn');

  function buildWhatsappMessage() {
    const lines = [
      'Olá Lucas! Vim pela sua página comercial e quero solicitar um orçamento:',
      `• Solução desejada: ${state.projectType}`,
      `• Segmento: ${state.segment}`,
    ];
    if (state.referenceProject) {
      lines.push(`• Projeto de referência: ${state.referenceProject}`);
    }
    if (state.note.trim()) {
      lines.push(`• Detalhes: ${state.note.trim()}`);
    }
    lines.push('Pode me passar como funciona e o prazo?');
    return lines.join('\n');
  }

  function updateSimulatorUI() {
    simTypeButtons.forEach((btn) => {
      const active = btn.dataset.type === state.projectType;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-checked', String(active));
    });

    simSegmentButtons.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.segment === state.segment);
    });

    const msg = buildWhatsappMessage();
    simPreviewText.textContent = msg;
    simWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  // Interactive Pain Cards
  painCards.forEach((card) => {
    card.addEventListener('click', () => {
      painCards.forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');

      const painKey = card.dataset.pain;
      const simType = card.dataset.sim;
      if (painSummaryMap[painKey]) {
        selectedPainTitle.textContent = painSummaryMap[painKey];
      }
      if (simType) {
        state.projectType = simType;
        state.referenceProject = '';
        updateSimulatorUI();
      }
      selectedPainLink.textContent = `Simular "${simType}" agora`;
    });
  });

  // Project Category Filter
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // "Quero um igual" Project Pickers
  pickProjectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.projectType = btn.dataset.pickType || 'Projeto Sob Medida';
      state.referenceProject = btn.dataset.pickProject || '';
      updateSimulatorUI();
      const simSection = document.getElementById('simulador');
      if (simSection) {
        simSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Simulator Controls
  simTypeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.projectType = btn.dataset.type;
      state.referenceProject = '';
      updateSimulatorUI();
    });
  });

  simSegmentButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.segment = btn.dataset.segment;
      updateSimulatorUI();
    });
  });

  if (simNoteInput) {
    simNoteInput.addEventListener('input', (e) => {
      state.note = e.target.value;
      updateSimulatorUI();
    });
  }

  // Show floating WhatsApp shortcut once user scrolls past Hero
  const waFloat = document.querySelector('.wa-float');
  if (waFloat) {
    const toggleFloat = () => {
      waFloat.classList.toggle('is-visible', window.scrollY > 260);
    };
    window.addEventListener('scroll', toggleFloat, { passive: true });
    toggleFloat();
  }

  updateSimulatorUI();
})();
