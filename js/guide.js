(() => {
  'use strict';

  const THEME_KEY = 'bharatviz_theme_v5';
  const SAMPLE_ROWS = [
    { Sr: 1, Name: 'Narayan Singh', Cell: '7568130232', Location: 'Barmer', State: 'Rajasthan' },
    { Sr: 2, Name: 'Narendra Singh', Cell: '7073851200', Location: 'Lakhasar', State: 'Rajasthan' },
    { Sr: 3, Name: 'Rawal Singh', Cell: '8949935002', Location: 'Lakhasar', State: 'Rajasthan' },
    { Sr: 4, Name: 'Mahendra Singh', Cell: '8637608282', Location: 'Barmer', State: 'Rajasthan' },
    { Sr: 5, Name: 'Sanjay Kumar', Cell: '9303925322', Location: 'Bhimguda', State: 'Gujarat' },
    { Sr: 6, Name: 'Dinesh Kumar', Cell: '8097893948', Location: 'Dwarka', State: 'Gujarat' }
  ];

  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');

  function applyTheme(isDark) {
    document.body.classList.toggle('theme-dark', isDark);
    document.body.classList.toggle('theme-light', !isDark);
    if (themeIcon) themeIcon.textContent = isDark ? '🌙' : '☀️';
  }

  applyTheme(localStorage.getItem(THEME_KEY) === 'dark');

  themeToggleBtn?.addEventListener('click', () => {
    const nextDark = !document.body.classList.contains('theme-dark');
    applyTheme(nextDark);
    localStorage.setItem(THEME_KEY, nextDark ? 'dark' : 'light');
  });

  document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      const icon = question.querySelector('.faq-toggle-ico');
      const isVisible = answer.style.display === 'block';
      answer.style.display = isVisible ? 'none' : 'block';
      if (icon) icon.textContent = isVisible ? '+' : '−';
    });
  });

  function showToast(msg) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    const icon = document.createElement('span');
    icon.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
    const text = document.createElement('span');
    text.textContent = msg;
    toast.append(icon, text);
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 250);
    }, 2500);
  }

  function downloadSampleExcel() {
    try {
      if (typeof XLSX === 'undefined') {
        showToast('Excel library loading, please retry in a moment.');
        return;
      }
      const ws = XLSX.utils.json_to_sheet(SAMPLE_ROWS);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Customers');
      XLSX.writeFile(wb, 'Official_CodeCrafters_Customer_Template.xlsx');
      showToast('Template downloaded: Official_CodeCrafters_Customer_Template.xlsx');
    } catch (err) {
      console.error(err);
      showToast('Download failed. Try copying the sample CSV instead.');
    }
  }

  function copySampleCsv() {
    const csv = [
      'Sr,Name,Cell,Location,State',
      ...SAMPLE_ROWS.map((r) => `${r.Sr},${r.Name},${r.Cell},${r.Location},${r.State}`)
    ].join('\n');

    navigator.clipboard.writeText(csv)
      .then(() => showToast('Sample CSV copied to clipboard!'))
      .catch(() => showToast('Failed to copy. Please allow clipboard permissions.'));
  }

  document.querySelectorAll('[data-guide-action="download-xlsx"]').forEach((btn) => {
    btn.addEventListener('click', downloadSampleExcel);
  });
  document.querySelectorAll('[data-guide-action="copy-csv"]').forEach((btn) => {
    btn.addEventListener('click', copySampleCsv);
  });
})();
