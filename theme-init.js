// Tema ilk boyamadan önce uygulanır (yanıp sönmeyi önler). Harici dosyadır; böylece CSP satır içi betik gerektirmez.
try {
  const savedTheme = localStorage.getItem('dersoyun.theme');
  document.documentElement.dataset.theme = ['moonlight', 'gece', 'grafit', 'dise', 'acik'].includes(savedTheme) ? savedTheme : 'dise';
} catch {
  document.documentElement.dataset.theme = 'dise';
}
