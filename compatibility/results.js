const container = document.querySelector('#results');
async function loadResults() {
  const response = await fetch('results.json');
  if (!response.ok) throw new Error('Compatibility data unavailable');
  const results = await response.json();
  for (const result of results) {
    const card = document.createElement('article');
    card.className = 'release';
    for (const [tag, value] of [
      ['h2', result.device],
      ['p', result.status + ' · ' + result.version],
      ['p', result.vehicle === 'None' ? '' : result.vehicle + ' · ' + result.adapter],
      ['p', result.notes]
    ]) {
      if (!value) continue;
      const element = document.createElement(tag);
      element.textContent = value;
      card.append(element);
    }
    container.append(card);
  }
}
loadResults().catch(() => {
  container.textContent = 'Compatibility results are temporarily unavailable.';
});
