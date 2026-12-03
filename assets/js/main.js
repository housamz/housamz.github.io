function filterCards(category, clickedBtn) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('bg-charcoal', 'text-white');
    btn.classList.add('bg-white', 'text-slateText', 'border', 'border-stone-200');
  });
  clickedBtn.classList.remove('bg-white', 'text-slateText', 'border', 'border-stone-200');
  clickedBtn.classList.add('bg-charcoal', 'text-white');

  document.querySelectorAll('.work-card').forEach(card => {
    const cats = card.getAttribute('data-cat').split(' ');
    if (category === 'all' || cats.includes(category)) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

function selectTopic(topic, clickedPill) {
  document.querySelectorAll('.topic-pill').forEach(pill => {
    pill.classList.remove('bg-white', 'text-charcoal', 'font-bold');
    pill.classList.add('bg-white/15', 'text-white', 'font-semibold');
  });
  clickedPill.classList.remove('bg-white/15', 'text-white', 'font-semibold');
  clickedPill.classList.add('bg-white', 'text-charcoal', 'font-bold');

  const topicInput = document.getElementById('form-topic');
  const subjectInput = document.getElementById('form-subject');
  if (topicInput) topicInput.value = topic;
  if (subjectInput) subjectInput.value = `HMZ Lab Project Inquiry — ${topic}`;
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('project-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('form-submit-btn');
    const errorMsg = document.getElementById('form-error');
    const successBox = document.getElementById('form-success');

    errorMsg.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = submitBtn.dataset.loading;

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      const result = await response.json();

      if (result.success) {
        form.classList.add('hidden');
        successBox.classList.remove('hidden');
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      errorMsg.classList.remove('hidden');
      submitBtn.disabled = false;
      submitBtn.textContent = submitBtn.dataset.default;
    }
  });
});

(function initThemeSwitcher() {
  const STORAGE_KEY = 'hmz-theme';
  const modes = ['system', 'light', 'dark'];
  const labels = {
    system: { icon: '◐', text: 'System' },
    light: { icon: '☀', text: 'Light' },
    dark: { icon: '☾', text: 'Dark' }
  };

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(mode) {
    const isDark = mode === 'dark' || (mode === 'system' && mediaQuery.matches);
    document.documentElement.classList.toggle('dark', isDark);

    const iconEl = document.getElementById('theme-icon');
    const labelEl = document.getElementById('theme-label');
    const btnEl = document.getElementById('theme-toggle');
    if (iconEl) iconEl.textContent = labels[mode].icon;
    if (labelEl) labelEl.textContent = labels[mode].text;
    if (btnEl) btnEl.title = `Theme: ${labels[mode].text} (click to switch)`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    let currentMode = localStorage.getItem(STORAGE_KEY) || 'system';
    if (!modes.includes(currentMode)) currentMode = 'system';
    applyTheme(currentMode);

    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        currentMode = modes[(modes.indexOf(currentMode) + 1) % modes.length];
        if (currentMode === 'system') {
          localStorage.removeItem(STORAGE_KEY);
        } else {
          localStorage.setItem(STORAGE_KEY, currentMode);
        }
        applyTheme(currentMode);
      });
    }

    mediaQuery.addEventListener('change', () => {
      if ((localStorage.getItem(STORAGE_KEY) || 'system') === 'system') {
        applyTheme('system');
      }
    });
  });
})();