/** Pure rendering shared by the static build and browser interactions. */
export function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
}

export function referenceCapacity(year, baseline, target) {
  return baseline.gw + (target.gw - baseline.gw) * (year - baseline.year) / (target.year - baseline.year);
}

export function chartMarkup(data, width = 1080, view = 'goal') {
  const compact = width < 600;
  const height = compact ? 280 : 330;
  const margin = {left: compact ? 36 : 48, right: compact ? 16 : 35, top: 34, bottom: 32};
  const history = view === 'history';
  const first = data.history[0];
  const last = data.history.at(-1);
  const maxYear = history ? last.year : data.target.year;
  const yMin = history ? Math.min(90, Math.floor(Math.min(...data.history.map(row => row.gw)) / 2) * 2) : 0;
  const yMax = history ? Math.max(100, Math.ceil(Math.max(...data.history.map(row => row.gw)) / 2) * 2) : Math.max(420, data.target.gw * 1.05, ...data.history.map(row => row.gw * 1.05));
  const x = year => margin.left + (year-first.year)/Math.max(1,maxYear-first.year)*(width-margin.left-margin.right);
  const y = gw => height-margin.bottom-(gw-yMin)/(yMax-yMin)*(height-margin.top-margin.bottom);
  const grid = history ? Array.from({length: 6}, (_,i) => yMin + (yMax-yMin)*i/5) : Array.from({length: Math.floor(yMax/100)+1}, (_,i) => i*100);
  const tickCount = compact ? 3 : 5;
  const years = [...new Set(Array.from({length:tickCount},(_,i)=>Math.round(first.year+(maxYear-first.year)*i/(tickCount-1))))];
  const line = data.history.map((row,i)=>`${i ? 'L' : 'M'}${x(row.year)},${y(row.gw)}`).join(' ');
  return `<title id="chart-title">${history ? `Recorded U.S. nuclear capacity, ${first.year}–${last.year}` : `U.S. nuclear capacity and an illustrative path to ${data.target.gw} GW`}</title>
  <desc id="chart-description">${data.history.map(row=>`${row.year}: ${row.gw} GW`).join('; ')}. ${history ? `Vertical axis spans ${yMin} to ${yMax} GW to show annual changes.` : `The dashed line from ${last.year} to ${data.target.gw} GW in ${data.target.year} is a linear reference, not a forecast. Capacity bases differ; see data and method.`}</desc>
  ${grid.map(gw=>`<line x1="${margin.left}" y1="${y(gw)}" x2="${width-margin.right}" y2="${y(gw)}" stroke="#46514b" stroke-width="1"/><text x="${margin.left-10}" y="${y(gw)+4}" text-anchor="end" fill="#b4beb7" font-size="12">${Number(gw.toFixed(1))}</text>`).join('')}
  <text x="${margin.left}" y="16" fill="#b4beb7" font-size="12">GW${history?' · expanded scale':''}</text>
  ${years.map(year=>`<text x="${x(year)}" y="${height-8}" text-anchor="middle" fill="#b4beb7" font-size="12">${year}</text>`).join('')}
  ${history ? '' : `<path d="M${x(last.year)},${y(last.gw)} L${x(data.target.year)},${y(data.target.gw)} L${x(data.target.year)},${y(0)} L${x(last.year)},${y(0)} Z" fill="#d8f782" opacity=".035"/><path data-series="reference" d="M${x(last.year)},${y(last.gw)} L${x(data.target.year)},${y(data.target.gw)}" fill="none" stroke="#ffb47f" stroke-width="2" stroke-dasharray="7 7"/><circle cx="${x(data.target.year)}" cy="${y(data.target.gw)}" r="5" fill="#ffb47f"/><text x="${x(data.target.year)-11}" y="${y(data.target.gw)-13}" text-anchor="end" fill="#ffb47f" font-size="${compact?14:18}">${data.target.gw} GW target</text>`}
  <path data-series="recorded" d="${line}" fill="none" stroke="#d8f782" stroke-width="3" stroke-linejoin="round"/>
  ${data.history.map(row=>`<circle cx="${x(row.year)}" cy="${y(row.gw)}" r="${history?4:2}" fill="#d8f782"/>`).join('')}
  <circle cx="${x(last.year)}" cy="${y(last.gw)}" r="5" fill="#d8f782"/>
  <text x="${x(last.year)+(history?-8:9)}" y="${y(last.gw)+(history?-16:24)}" text-anchor="${history?'end':'start'}" fill="#d8f782" font-size="${compact?14:18}">${last.gw.toFixed(2)} GW · ${last.year}</text>`;
}

export function policyMarkup(action, gap, showScale = true) {
  const e = escapeHTML;
  const heading = showScale ? 'h3' : 'h2';
  const width = action.scopeGW === null ? null : Math.min(100, action.scopeGW / gap * 100);
  return `<div class="policy-summary"><div><${heading}>${e(action.title)}</${heading}><span class="status">${e(action.status)}</span></div><div class="scope-quantity">${e(action.quantity)}<small>${e(action.quantityLabel)}</small></div></div>
  ${showScale && width !== null ? `<div class="scope-bar"><div class="scope-track" role="img" aria-label="${e(action.quantity)} in reported scope compared with an illustrative ${gap.toFixed(1)} GW gap. Not delivered capacity."><span class="scope-fill" style="width:${width}%"></span></div><p>${e(action.quantity)} in scope / approximately ${gap.toFixed(0)} GW to add. Different rating bases; scale comparison only.</p></div>` : ''}
  <div class="policy-copy"><p><b>How it could help.</b> ${e(action.mechanism)}</p><p><b>Still required.</b> ${e(action.conditions)}</p><p class="overlap">${e(action.overlap)}</p><p class="basis">${e(action.context)}</p><p class="basis">${e(action.date)} · ${e(action.basis)}</p><a href="${e(action.source)}" target="_blank" rel="noreferrer">${e(action.sourceLabel)} ↗</a>${action.projects.map(slug=>` · <a href="#project-${e(slug)}">Related project →</a>`).join('')}</div>`;
}
