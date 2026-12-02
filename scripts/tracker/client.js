const trackerData = JSON.parse(document.getElementById('deployment-data').textContent);
const chart = document.getElementById('capacity-chart');
let chartView = 'goal';
function drawChart() {
  const width = Math.max(280, Math.round(chart.parentElement.getBoundingClientRect().width));
  chart.setAttribute('viewBox', `0 0 ${width} ${width < 600 ? 280 : 330}`);
  chart.innerHTML = chartMarkup(trackerData, width, chartView);
}
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
  chartView = button.dataset.view;
  document.querySelectorAll('[data-view]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('.legend .dashed').parentElement.hidden = chartView === 'history';
  drawChart();
}));
new ResizeObserver(() => { if (!chart.closest('[data-page]').hidden) drawChart(); }).observe(chart.parentElement);
document.getElementById('action-select').addEventListener('change', event => {
  const action = trackerData.actions.find(row => row.id === event.target.value);
  document.getElementById('policy-panel').innerHTML = policyMarkup(action, trackerData.gap);
});
const search = document.getElementById('project-search');
const region = document.getElementById('region-filter');
const role = document.getElementById('role-filter');
function filterProjects() {
  let count = 0;
  const query = search.value.toLocaleLowerCase().trim();
  document.querySelectorAll('.project-row').forEach(row => {
    const project = trackerData.projects.find(project => project.slug === row.dataset.project);
    const match = `${project.name} ${project.developer} ${project.location}`.toLocaleLowerCase().includes(query)
      && (!region.value || project.region === region.value) && (!role.value || project.reactorRole === role.value);
    row.hidden = !match;
    if (match) count++;
  });
  document.getElementById('project-count').textContent = `${count} of ${trackerData.projects.length} projects`;
  document.getElementById('project-empty').hidden = count > 0;
}
search.addEventListener('input', filterProjects);
region.addEventListener('change', filterProjects);
role.addEventListener('change', filterProjects);
document.getElementById('clear-filters').addEventListener('click', () => {
  search.value = ''; region.value = ''; role.value = ''; filterProjects(); search.focus();
});
function route(focus = false) {
  const page = pageForHash(location.hash);
  document.querySelectorAll('[data-page]').forEach(section => { section.hidden = section.dataset.page !== page; });
  document.querySelectorAll('[data-nav]').forEach(anchor => {
    if (anchor.dataset.nav === navForPage(page)) anchor.setAttribute('aria-current','page');
    else anchor.removeAttribute('aria-current');
  });
  const section = document.querySelector(`[data-page="${page}"]`);
  document.title = `${section.querySelector('h1').textContent} | Fission 2050`;
  if (focus) {
    const heading = section.querySelector('h1');
    heading.tabIndex = -1; heading.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  if (page === 'overview') drawChart();
}
window.addEventListener('hashchange', () => route(true));
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault(); document.getElementById('content').focus();
});
route();
