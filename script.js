const $ = s => document.querySelector(s);
const stage = $('#stage'),
  main = $('main'),
  exitPage = $('#exit');
const system = matchMedia('(prefers-color-scheme: dark)');
let mode = 'system';
try {
  mode = localStorage.getItem('kp-theme') || mode;
} catch {}
function theme() {
  document.documentElement.classList.toggle('dark', mode === 'dark' || mode === 'system' && system.matches);
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === (document.documentElement.classList.contains('dark') ? 'dark' : 'light')));
}
system.onchange = theme;
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
  mode = b.dataset.mode;
  try {
    localStorage.setItem('kp-theme', mode);
  } catch {}
  theme();
});
theme();


// Render each velvet panel once. Vary fold width, sheen and shadow with depth.
function curtain(canvas, side) {
  const w = canvas.width = 960,
    h = canvas.height = 1300,
    ctx = canvas.getContext('2d');
  const pixels = ctx.createImageData(w, h),
    a = pixels.data;
  const {
    sin,
    cos,
    pow,
    exp,
    PI
  } = Math;
  for (let j = 0; j < h; j++) {
    const y = j / h;
    for (let i = 0; i < w; i++) {
      const x = i / w,
        t = x * 6.75 + .12 * sin(12 * x + side) + .05 * sin(25 * x + side) + .18 * y * sin(8 * x + side) * x + .26 * y * y * x + .15 * cos(4 * y) * x * x;
      const u = t * 2 * PI;
      const fold = .5 + .5 * cos(u + .52 * sin(u + .65) + .35 * sin(2.41 * u + .4 * y));
      const sheen = pow(fold, 2.5) * (.76 + .24 * cos(3 * u + .5));
      const light = (.43 + .64 * exp(-5 * (y - .26) ** 2)) * (1 - .62 * x ** 5) * (.64 + .36 * x);
      const shade = light * (.26 + .6 * fold + .38 * sheen + .07 * sin(u * 2.3)) * (1 - .94 * exp(-x * 120));
      const glow = exp(-3 * x * x - 5 * (y - .32) ** 2);
      const grain = (Math.random() - .5) * (9 + 16 * shade);
      const k = 4 * (j * w + (side ? i : w - 1 - i));
      a[k] = 19 + shade * 175 + glow * 30 + grain;
      a[k + 1] = 2 + shade * 21 + glow * 4 + grain * .58;
      a[k + 2] = 11 + shade * 37 + glow * 9 + grain * .7;
      a[k + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  ctx.shadowColor = '#ffc97d';
  ctx.shadowBlur = 7;
  for (let n = 0; n < 155; n++) {
    ctx.fillStyle = 'rgba(255,215,150,' + Math.random() * .7 + ')';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, .45 + Math.random() ** 3 * 2, 0, 7);
    ctx.fill();
  }
}
document.querySelectorAll('canvas').forEach(curtain);

// Icons are inlined so profile links also work offline.

// Portfolio icons
const icons = {
  Resume: '<path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h5"/>',
  LinkedIn: '<rect width="22" height="22" x="1" y="1" rx="4" fill="currentColor" stroke="none"/><path stroke="var(--surface)" stroke-width="3" d="M6 10v8m5-8v8m0-4q0-4 3.5-4t3.5 4v4M6 6v.2"/>',
  GitHub: '<path fill="currentColor" stroke="none" d="M12 .6A11.5 11.5 0 0 0 8.4 23c.6.1.8-.2.8-.6v-2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.4-1.3-5.4-5.8 0-1.3.4-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2 1.8-.5 3.7-.5 5.5 0C17 4.7 18 5 18 5c.7 1.7.3 2.9.2 3.2.8.9 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.4 5.8.5.4.8 1.2.8 2.3v3c0 .3.2.6.8.5A11.5 11.5 0 0 0 12 .6"/>',
  HackerRank: '<path fill="currentColor" d="M12 1l9 5v12l-9 5-9-5V6z"/><path stroke="var(--surface)" stroke-width="2.6" d="M9 7v10m6-10v10m-6-5h6"/>',
  LeetCode: '<path stroke-width="3" d="M16 2L5 13q-2 2 0 4l4 4q2 2 5 0l3-3M9 9q3-4 6-1l2 2"/><path stroke="#d79432" stroke-width="3" d="M12 14h9"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/>'
};
document.querySelectorAll('nav a,.contact a').forEach((a, i) => {
  const key = i === 5 ? 'mail' : i === 6 ? 'LinkedIn' : a.textContent;
  a.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[key] + '</svg>');
});

// Portfolio content
const sections = {
  Education: [['2021 – 2025', 'Bachelor of Technology', 'National Institute of Technology Jalandhar', [['7.70', 'CGPA']]], ['2021', 'Joint Entrance Examination', '', [['98.9 percentile', 'JEE Main'], ['11,343', 'JEE Main rank'], ['9,826', 'JEE Advanced rank']]], ['2021', 'Class XII', 'Sri Chaitanya Techno School, Bengaluru', [['95%', '']]], ['2019', 'Class X', 'Narayana Olympiad School, Bengaluru', [['94%', '']]]],
  Experience: [['July 2026 – Present', 'Product Manager', ["Launched a self-service safety website and tracked drop-offs from product selection to payment.", "Led Pivot Boost, a platform that extracts and publishes tenders for business buyers.", "Introduced ₹1 penny-drop checks to verify bank accounts before issuing credit."], [['₹25 lakh+', 'Monthly revenue from the safety website'], ['160+', 'Paying companies on Pivot Boost'], ['₹2.8 crore+', 'Losses prevented by penny-drop checks']], null, 'Birla Pivot, Aditya Birla Group'], ['July 2025 – June 2026', 'Product Analyst', ["Automated purchase order processing with optical character recognition.", "Worked with sales and engineering to prioritise existing buyers and warm tender leads."], [['47%', 'Less time to process each purchase order'], ['35%', 'Fewer irrelevant tender leads flagged as matches'], ['12%', 'Lower cost per customer acquired']], null, 'Birla Pivot, Aditya Birla Group'], ['January – June 2025', 'Product Intern', ["Automated credit risk assessments using financial records.", "Segmented buyers by purchasing behaviour to tailor retention campaigns."], [['3,200', 'Buyers assessed for credit risk'], ['22%', 'Reduction in buyer churn'], ['30%', 'Higher average order value']], null, 'Grasim Industries Limited']],
  Projects: [['Campus recruitment', 'CareerSync', ["Connected students, recruiters and placement officers through linked portals with automatic profile syncing.", "Built dashboards to analyse salaries and offers across 8,000+ alumni records."], [['1,350+', 'Students'], ['100+', 'Recruiters'], ['84%', 'Reduction in duplicate profile data']], 'CareerSync'], ['Sleep research', 'Shayan', ["Tracked light exposure, sound disturbances and sleep duration to study sleep patterns.", "Used particle swarm optimisation to tune an XGBoost model for sleep prediction."], [['3', 'Factors tracked: light, sound and sleep duration'], ['Finalist', 'GSC competition']], 'shayan-'], ['Recommendation system', 'Book-Sage', ["Applied collaborative filtering to identify readers with similar ratings.", "Ranked recommendations using cosine similarity across book features."], [['Collaborative filtering', 'Find readers with shared tastes'], ['Cosine similarity', 'Compare books by their features']], 'book-sage'], ['Computer vision', 'Brain tumour classification', ["Trained neural networks on magnetic resonance images using transfer learning.", "Classified scans into four groups and evaluated predictions on a separate test set."], [['3,200+', 'MRI scans used for training'], ['98.7%', 'Test accuracy'], ['99.1%', 'Precision']], 'Brain-Tumour-Classification']],
  Impact: [['Acquisition', 'Finding the right buyers', ['Worked with sales and engineering to change how the team ranked tender leads.', 'Prioritised existing buyers and prospects who had already shown interest, reducing time spent on poor matches.'], [['35%', 'Fewer irrelevant tender leads flagged as matches'], ['12%', 'Lower cost per customer acquired']]], ['Document automation', 'Reading purchase orders', ['Used AI-powered optical character recognition (OCR) to read line items directly from purchase orders.', 'Measured extraction accuracy separately for steel and non-steel items to track how reliably the system read each category.'], [['16s to under 9s', 'Time to process one purchase order'], ['38% to 86%', 'Improved AI OCR accuracy for steel line items'], ['18% to 67%', 'Improved AI OCR accuracy for non-steel line items']]], ['Data infrastructure', 'Making analytics faster', ['Reorganised clickstream data into columns so queries could read only the fields needed for analysis.', 'Ran independent processing tasks in parallel to reduce the cost of preparing data for reporting.'], [['36 million+', 'Clickstream records moved to columnar storage'], ['38%', 'Reduction in query response time'], ['60%', 'Reduction in data pipeline processing costs']]]]
};

// Section rendering
function render(section) {
  cards.querySelectorAll('article').forEach(el => watch.unobserve(el));
  cards.innerHTML = sections[section].map(([date, title, copy, stats = [], repo, company], index) => {
    if (section === 'Education' && index !== 1) {
      const degree = index === 0;
      return `<article class="grade"><div><time>${date}</time><h3>${title}</h3>
      ${degree ? '<b>Stream: Information Technology</b>' : ''}<p>${copy}</p>
      ${degree ? '' : '<p>Central Board of Secondary Education</p>'}</div>
      <strong>${degree ? '<small>CGPA</small>' : ''}${stats[0][0]}</strong></article>`;
    }
    const metrics = stats.map(([value, label], j) => `<div style="--j:${j}"><strong>${value}</strong><span>${label}</span></div>`).join('');
    return `<article class="${section === 'Impact' ? 'impact' : ''}" style="--i:${index}"><div class="row"><div class="titleLinks"><h3>${title}</h3>
      ${repo ? '<a target="_blank" rel="noopener noreferrer" href="https://github.com/klperiwal/' + repo + '">GitHub</a>' : ''}
      ${repo === 'shayan-' ? '<a target="_blank" rel="noopener noreferrer" href="https://youtu.be/R_VCb2mgmMc">YouTube demo</a><a target="_blank" rel="noopener noreferrer" href="https://drive.google.com/drive/folders/1yv8KQtmv4E_oVvbSgXyiey5_IU2-NY1W?usp=share_link">Download APK</a>' : ''}
      ${repo === 'CareerSync' ? '<a target="_blank" rel="noopener noreferrer" href="https://nitj-jobify.netlify.app/">Website Link</a>' : ''}
      </div><time>${date}</time></div>
      ${company ? '<b>' + company + '</b>' : ''}${Array.isArray(copy) ? '<ul>' + copy.map(line => '<li>' + line + '</li>').join('') + '</ul>' : ''}
      ${metrics ? '<div class="metrics">' + metrics + '</div>' : ''}</article>`;
  }).join('');
  cards.querySelectorAll('article').forEach(el => watch.observe(el));
}

// Skills and tools
const marks = {
  Vercel: '<path fill="currentColor" d="M12 2 24 22H0Z"/>',
  Slack: '<g fill="#36c5f0"><path d="M3 6h5a2.5 2.5 0 1 1 0 5H3a2.5 2.5 0 0 1 0-5M11 5H8.5A2.5 2.5 0 1 1 11 2.5Z"/></g><g fill="#2eb67d"><rect x="13" y=".5" width="5" height="10.5" rx="2.5"/><path d="M19 11V8.5a2.5 2.5 0 1 1 2.5 2.5Z"/></g><g fill="#ecb22e"><rect x="13" y="13" width="10.5" height="5" rx="2.5"/><path d="M13 19h2.5a2.5 2.5 0 1 1-2.5 2.5Z"/></g><g fill="#e01e5a"><rect x="6" y="13" width="5" height="10.5" rx="2.5"/><path d="M5 13v2.5A2.5 2.5 0 1 1 2.5 13Z"/></g>',
  HTML: '<path fill="#e44d26" d="M2 1h20l-2 20-8 2-8-2z"/><path fill="#f16529" d="M12 3h8l-1.6 16.3L12 21z"/><path fill="white" d="M6 5h12l-.2 2.5H8.7L9 10h8.6l-.8 7-4.8 1.4L7 17l-.3-3.7h2.5l.2 1.8 2.6.7 2.6-.7.3-2.7H6.7z"/>',
  CSS: '<path fill="#1572b6" d="M2 1h20l-2 20-8 2-8-2z"/><path fill="#33a9dc" d="M12 3h8l-1.6 16.3L12 21z"/><path fill="white" d="M6 5h12l-1.2 12-4.8 1.4L7 17l-.3-3.7h2.5l.2 1.8 2.6.7 2.6-.7.3-2.7H9l-.2-2.5h6.3l.2-2.4h-9z"/>',
  JavaScript: '<path fill="#f7df1e" d="M0 0h24v24H0z"/><text x="6" y="21" font-family="Arial" font-size="13" font-weight="bold" fill="#151515">JS</text>',
  Postman: '<circle cx="12" cy="12" r="12" fill="#ff6c37"/><path fill="white" d="m3 21 2-5 3 3-2 .2zM6 15Q9 9 15 7l2 2q-2 6-8 9z"/><circle cx="17.7" cy="6.3" r="3.1" fill="white"/><path stroke="#ff6c37" stroke-width=".9" d="M6 18 17 7m1-3-1 1 3 3M14 6l4 4"/>',
  Figma: '<path fill="#f24e1e" d="M12 0H8a4 4 0 0 0 0 8h4Z"/><path fill="#ff7262" d="M12 0h4a4 4 0 0 1 0 8h-4Z"/><circle cx="16" cy="12" r="4" fill="#1abcfe"/><path fill="#a259ff" d="M12 8H8a4 4 0 0 0 0 8h4Z"/><path fill="#0acf83" d="M12 16H8a4 4 0 1 0 4 4Z"/>',
  Notion: '<rect x="2" y="2" width="20" height="20" rx="3" fill="white" stroke="black"/><text x="5" y="18" font-size="18" font-weight="bold" fill="black">N</text>',
  Confluence: '<path fill="#2469ce" d="M1 16Q4 9 9 12l9 4-3 6-7-4q-2-1-3 1zM23 8q-3 7-8 4L6 8l3-6 7 4q2 1 3-1z"/>',
  Amplitude: '<circle cx="12" cy="12" r="12" fill="#2975ed"/><path stroke="#fff" fill="none" d="M2 13h19M6 17Q8-5 12 11T19 10"/>',
  'Jira': '<path fill="#2368cb" d="M2 11h11v11a5 5 0 0 1-5-5v-1H7a5 5 0 0 1-5-5ZM6 6h12v12h-1a4 4 0 0 1-3-4v-4h-4Q6 10 6 6ZM11 1h12v12q-4 0-4-4V5h-4q-4 0-4-4"/>',
  'SQL': '<g stroke="#37648a" fill="none" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/></g>',
  'Power BI': '<path fill="#e3ad17" d="M16 2h6v20h-6zM9 7h6v15H9zM2 12h6v10H2z"/>',
  'Git': '<rect fill="#d85430" x="4" y="4" width="16" height="16" rx="2" transform="rotate(45 12 12)"/><path stroke="white" d="M7 5l10 10M12 10v7"/><g fill="white"><circle cx="12" cy="10" r="2"/><circle cx="17" cy="15" r="2"/><circle cx="12" cy="17" r="2"/></g>',
  'Azure': '<path fill="#2279c3" d="M1 21 8 2h7L8 21zM15 3l8 18h-6l-7-7h8z"/>',
  'Firebase': '<path fill="#e69324" d="M3 18 6 1l4 7 3-5 3 6 4-4 2 13-10 5z"/><path fill="#f6c24a" d="M3 18 20 5l2 13-10 5z"/>',
  'Google Analytics': '<circle cx="4" cy="19" r="3" fill="#ecaa22"/><rect x="9" y="9" width="6" height="13" rx="3" fill="#ecaa22"/><rect x="17" y="1" width="6" height="21" rx="3" fill="#cb7724"/>',
  'Streamlit': '<path fill="#d45157" d="M0 6l7 4 5-6 5 6 7-4-4 13H4z"/><path fill="#ef9687" d="m0 6 20 13H4z"/>'
};
const groups = [['Product', 'Product vision and strategy, roadmapping, funnel analysis, A/B testing, buyer segmentation, retention, pricing and go-to-market planning.', 'Jira|J,Notion|N,Figma|F,Confluence|C,Amplitude|A,Slack|S'], ['Analytics', 'Business analysis, data storytelling, forecasting, data mining, visualisation, web scraping, extraction, transformation and loading.', 'SQL|≡,Python|Py,Excel|X,Power BI|▥,Apache Superset|∞,Google Analytics|GA,Streamlit|St,scikit-learn|sk,LangChain|LC'], ['Engineering', 'Web development, database design, REST APIs, version control and cloud infrastructure.', 'C++|C⁺⁺,JavaScript|JS,HTML|5,CSS|3,PostgreSQL|Pg,Amazon Web Services|aws,Azure|A,Firebase|F,Git|git,Postman|P,Vercel|V']];
$('#toolkit').innerHTML = groups.map(([name, description, list]) => `<section><h3>${name}</h3><p>${description}</p><div class="tools">${list.split(',').map(pair => {
  const [label, mark] = pair.split('|');
  return `<span>${marks[label] ? '<svg aria-hidden="true" viewBox="0 0 24 24" style="stroke:none">' + marks[label] + '</svg>' : '<b aria-hidden="true">' + mark + '</b>'}${label}</span>`;
}).join('')}</div></section>`).join('');

// Animations and tab controls
const watch = new IntersectionObserver(entries => entries.forEach(({
  target,
  isIntersecting
}) => {
  if (isIntersecting) {
    target.classList.add('show');
    watch.unobserve(target);
  }
}), {
  threshold: .08
});
document.querySelectorAll('#toolkit section,.hobbies>*,footer').forEach(el => watch.observe(el));
const tabs = $('[role=tablist]'),
  cards = $('#cards');
function select(tab) {
  for (const b of tabs.children) {
    b.setAttribute('aria-selected', b === tab);
    b.tabIndex = b === tab ? 0 : -1;
  }
  cards.setAttribute('aria-labelledby', tab.id);
  render(tab.textContent);
}
Object.keys(sections).forEach((name, i) => {
  const b = document.createElement('button');
  b.id = 'tab' + i;
  b.textContent = name;
  b.setAttribute('role', 'tab');
  b.setAttribute('aria-controls', 'cards');
  b.onclick = () => select(b);
  b.onkeydown = e => {
    const index = {
      ArrowRight: (i + 1) % 4,
      ArrowLeft: (i + 3) % 4,
      Home: 0,
      End: 3
    }[e.key];
    if (index !== undefined) {
      e.preventDefault();
      tabs.children[index].focus();
      select(tabs.children[index]);
    }
  };
  tabs.append(b);
});
select(tabs.firstChild);

// Each arrival counts once. A standalone copy has its own browser-local total.

// Visit counter
let atHome = false;
async function landing() {
  const number = $('#views');
  if (location.protocol === 'file:' || !document.querySelector('meta[name="shared-counter"]')) {
    number.parentElement.setAttribute('aria-label', 'Local page views');
    try {
      const next = Number(localStorage.getItem('kp-views') || 16) + 1;
      localStorage.setItem('kp-views', String(next));
      number.textContent = next;
    } catch {
      number.textContent = '—';
    }
    return;
  }
  number.textContent = '…';
  try {
    const response = await fetch('/api/landing', {
      method: 'POST',
      cache: 'no-store'
    });
    if (!response.ok) throw Error();
    number.textContent = (await response.json()).views.toLocaleString('en-IN');
  } catch {
    number.textContent = '—';
  }
}

// Navigation and opening sequence
let run = 0;
function route() {
  run++;
  const home = !location.hash;
  if (home && !atHome) landing();
  atHome = home;
  const inside = location.hash === '#portfolio';
  document.body.classList.toggle('inside', inside);
  stage.hidden = inside;
  stage.inert = inside;
  main.inert = !inside;
  stage.className = '';
  document.body.classList.remove('lit');
  exitPage.hidden = true;
  $('[role=status]').textContent = '';
  window.scrollTo(0, 0);
  if (location.hash === '#open-resume' || location.hash === '#open-portfolio') {
    reveal(location.hash === '#open-resume');
  }
}
window.onhashchange = route;
window.onpageshow = e => {
  if (e.persisted) {
    atHome = false;
    route();
  }
};
const wait = ms => new Promise(done => setTimeout(done, ms));

// The browser opens the link first. Animate in that tab without blocking pop-ups.
async function reveal(resume) {
  const id = ++run;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  stage.classList.add('busy');
  $('[role=status]').textContent = resume ? 'Loading Resume' : 'Redirecting to my portfolio…';
  exitPage.hidden = !resume;
  await wait(800);
  if (id !== run) return;
  stage.classList.add('open');
  if (!resume) document.body.classList.add('inside');
  await wait(reduced ? 0 : 1850);
  if (id !== run) return;
  document.body.classList.add('lit');
  await wait(reduced ? 0 : 1000);
  if (id !== run) return;
  if (resume) {
    stage.hidden = true;
    location.replace($('#exit a').href);
  } else {
    location.replace('#portfolio');
    $('.bio h1').focus({
      preventScroll: true
    });
  }
}
route();

