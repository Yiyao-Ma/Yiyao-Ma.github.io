// 共用的论文列表渲染器。添加论文请编辑 publications-data.js，无需修改此文件。
(() => {
  const list = document.querySelector('#publication-list');
  if (!list) return;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));

  function renderPaper(paper) {
    const authors = escapeHtml(paper.authors)
      .replace(/Yiyao Ma\*?/g, '<strong>$&</strong>')
      .replace(/†/g, '<sup>†</sup>');

    // award 是可选字段；没有奖项时不生成额外行。
    const award = typeof paper.award === 'string' && paper.award.trim()
      ? `<p class="paper-award">${escapeHtml(paper.award.trim())}</p>`
      : '';

    const links = paper.links.map((link) => `
      <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
        ${escapeHtml(link.label)} ↗
      </a>
    `).join('');

    return `
      <article class="paper" id="${escapeHtml(paper.id)}">
        <div class="paper-image">
          <img
            src="${escapeHtml(paper.image)}"
            alt="Overview of ${escapeHtml(paper.title)}"
            loading="lazy"
          >
        </div>
        <div class="paper-body">
          <h3>${escapeHtml(paper.title)}</h3>
          <p class="authors">${authors}</p>
          <p class="venue">${escapeHtml(paper.venue)}</p>
          ${award}
          <div class="paper-links">${links}</div>
        </div>
      </article>
    `;
  }

  // 同一年内保留数据文件中的顺序。
  const papers = [...PUBLICATIONS].sort((a, b) => b.year - a.year);
  const showAll = list.dataset.view === 'all';
  const visiblePapers = showAll ? papers : papers.filter((paper) => paper.selected);
  let previousYear = null;

  list.innerHTML = visiblePapers.map((paper) => {
    let heading = '';
    if (showAll && paper.year !== previousYear) {
      heading = `<h2 class="year-heading">${escapeHtml(paper.year)}</h2>`;
      previousYear = paper.year;
    }
    return heading + renderPaper(paper);
  }).join('');

  const count = document.querySelector('#publication-count');
  if (count) count.textContent = `${papers.length} publications`;
})();
