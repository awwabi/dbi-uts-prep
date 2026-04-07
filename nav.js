/**
 * Lab Navigation Sidebar
 * Injects a fixed left sidebar with links to all 19 labs.
 * Page content is shifted right to avoid overlap.
 */
(function () {
  'use strict';

  var WIDTH = 240;

  var labs = [
    { group: 'HTML Fundamentals', items: [
      { num: '01', title: 'Basic HTML Structure', path: '../../labs/01-basic-structure/index.html' },
      { num: '02', title: 'HTML Elements & Tags', path: '../../labs/02-html-elements/index.html' },
      { num: '03', title: 'Static vs Dynamic', path: '../../labs/03-static-vs-dynamic/index.html' },
      { num: '04', title: 'Links, Images & Semantic', path: '../../labs/04-links-and-images/index.html' }
    ]},
    { group: 'HTML Tables', items: [
      { num: '05', title: 'Basic Table Creation', path: '../../labs/05-basic-table/index.html' },
      { num: '06', title: 'Table with Rowspan', path: '../../labs/06-table-rowspan/index.html' },
      { num: '07', title: 'Table with Colspan', path: '../../labs/07-table-colspan/index.html' },
      { num: '08', title: 'Complex Table', path: '../../labs/08-complex-table/index.html' }
    ]},
    { group: 'HTML Forms', items: [
      { num: '09', title: 'Basic Form (Text Inputs)', path: '../../labs/09-basic-form/index.html' },
      { num: '10', title: 'Selection Inputs', path: '../../labs/10-selection-inputs/index.html' },
      { num: '11', title: 'Complete Order Form', path: '../../labs/11-complete-form/index.html' },
      { num: '12', title: 'HTML5 Validation', path: '../../labs/12-form-validation/index.html' }
    ]},
    { group: 'CSS Styling', items: [
      { num: '13', title: 'CSS Basics', path: '../../labs/13-css-basics/index.html' },
      { num: '14', title: 'CSS Flexbox Layout', path: '../../labs/14-css-layout/index.html' }
    ]},
    { group: 'JavaScript', items: [
      { num: '15', title: 'JS Basics', path: '../../labs/15-js-basics/index.html' },
      { num: '16', title: 'DOM Manipulation', path: '../../labs/16-js-dom/index.html' },
      { num: '17', title: 'Form Handling', path: '../../labs/17-js-forms/index.html' },
      { num: '18', title: 'Shopping Cart', path: '../../labs/18-js-shopping-cart/index.html' }
    ]},
    { group: 'Final Project', items: [
      { num: '19', title: 'Complete TechShop', path: '../../labs/19-final-project/index.html' }
    ]}
  ];

  // Detect current lab (works for both index.html and explain.html)
  var currentPath = window.location.pathname;
  var currentLab = '';
  var match = currentPath.match(/(\d{2})-[^/]+\/(index|explain)\.html$/);
  if (match) currentLab = match[1];

  // ── Styles ─────────────────────────────────────────
  var css = [
    /* Push body right to make room + gap */
    'body { margin-left: ' + (WIDTH + 24) + 'px !important; }',

    /* Sidebar */
    '.ln-sidebar{position:fixed;top:0;left:0;width:' + WIDTH + 'px;height:100vh;background:#1e293b;color:#cbd5e1;z-index:100000;display:flex;flex-direction:column;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;overflow:hidden}',

    /* Header */
    '.ln-head{padding:20px 16px 16px;border-bottom:1px solid #334155}',
    '.ln-head h2{font-size:15px;font-weight:700;color:#fff;margin:0 0 2px;border-left:none;padding:0}',
    '.ln-head p{font-size:11px;color:#64748b;margin:0;padding:0}',

    /* Nav */
    '.ln-nav{flex:1;overflow-y:auto;padding:6px 0}',
    '.ln-nav::-webkit-scrollbar{width:4px}',
    '.ln-nav::-webkit-scrollbar-thumb{background:#475569;border-radius:2px}',

    '.ln-group{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#475569;padding:12px 16px 4px}',

    '.ln-item{display:flex;align-items:center;gap:8px;padding:7px 16px;color:#94a3b8;text-decoration:none;font-size:12px;font-weight:500;border-left:3px solid transparent;transition:all .15s;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ln-item:hover{background:#334155;color:#e2e8f0}',
    '.ln-item.active{background:#334155;color:#fff;border-left-color:#818cf8}',
    '.ln-num{font-size:10px;font-weight:700;color:#64748b;min-width:18px;text-align:center;flex-shrink:0}',
    '.ln-item.active .ln-num{color:#818cf8}',

    /* Footer */
    '.ln-foot{padding:12px 16px;border-top:1px solid #334155}',
    '.ln-foot a{display:flex;align-items:center;gap:6px;color:#64748b;text-decoration:none;font-size:11px;font-weight:500;transition:color .15s}',
    '.ln-foot a:hover{color:#a5b4fc}',

    /* Responsive: collapse on small screens */
    '@media(max-width:768px){',
    '  body{margin-left:0!important}',
    '  .ln-sidebar{transform:translateX(-100%);transition:transform .25s ease}',
    '  .ln-sidebar.ln-open{transform:translateX(0)}',
    '  .ln-toggle{display:flex!important}',
    '  .ln-overlay{display:block!important}',
    '}',

    /* Mobile toggle + overlay (hidden on desktop) */
    '.ln-toggle{display:none;position:fixed;top:12px;left:12px;width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#8b5cf6);border:none;cursor:pointer;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(99,102,241,.35);z-index:100001;color:#fff;padding:0}',
    '.ln-toggle svg{width:20px;height:20px}',
    '.ln-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:99999}',

    /* Floating "Learn" button (left of correction button) */
    '.ln-learn{position:fixed;bottom:24px;right:92px;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#d97706);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(245,158,11,.4);z-index:99998;transition:transform .2s,box-shadow .2s;color:#fff;padding:0;text-decoration:none;font-size:26px;font-weight:700;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}',
    '.ln-learn:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(245,158,11,.5)}',
    '@media(max-width:500px){.ln-learn{bottom:16px;right:80px;width:48px;height:48px;font-size:22px}}'
  ].join('\n');

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // ── Build Sidebar ──────────────────────────────────
  var sidebar = document.createElement('aside');
  sidebar.className = 'ln-sidebar';

  var html = '<div class="ln-head"><h2>Learning Lab</h2><p>TechShop Lab Series</p></div>';
  html += '<nav class="ln-nav">';

  labs.forEach(function (group) {
    html += '<div class="ln-group">' + group.group + '</div>';
    group.items.forEach(function (lab) {
      var cls = 'ln-item' + (lab.num === currentLab ? ' active' : '');
      html += '<a class="' + cls + '" href="' + lab.path + '" ><span class="ln-num">' + lab.num + '</span>' + lab.title + '</a>';
    });
  });

  html += '</nav>';
  html += '<div class="ln-foot"><a href="../../index.html"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>All Labs Overview</a></div>';

  sidebar.innerHTML = html;
  document.body.appendChild(sidebar);

  // ── Floating "Learn" Button ────────────────────────
  if (currentLab && /index\.html$/.test(currentPath)) {
    var explainPath = currentPath.replace('index.html', 'explain.html');
    var learnBtn = document.createElement('a');
    learnBtn.className = 'ln-learn';
    learnBtn.href = explainPath;
    learnBtn.title = 'Learn This Lab';
    learnBtn.textContent = '?';
    document.body.appendChild(learnBtn);
  }

  // ── Mobile Toggle + Overlay ────────────────────────
  var overlay = document.createElement('div');
  overlay.className = 'ln-overlay';
  document.body.appendChild(overlay);

  var toggle = document.createElement('button');
  toggle.className = 'ln-toggle';
  toggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  document.body.appendChild(toggle);

  toggle.addEventListener('click', function () {
    sidebar.classList.toggle('ln-open');
    overlay.style.display = sidebar.classList.contains('ln-open') ? 'block' : 'none';
  });
  overlay.addEventListener('click', function () {
    sidebar.classList.remove('ln-open');
    overlay.style.display = 'none';
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      sidebar.classList.remove('ln-open');
      overlay.style.display = 'none';
    }
  });
})();
