/**
 * Lab Corrector - Auto-checker for TechShop Lab Series
 *
 * Add this to any lab page by defining window.LAB_CHECKS before loading this script:
 *
 *   <script>
 *     window.LAB_CHECKS = [
 *       {
 *         description: 'Create an h1 heading',
 *         check: function() {
 *           var h1 = document.querySelector('h1');
 *           return {
 *             passed: h1 !== null,
 *             message: h1 ? 'Found!' : 'Missing <h1> element'
 *           };
 *         }
 *       }
 *     ];
 *   </script>
 *   <script src="../correction.js"></script>
 */
(function () {
  'use strict';

  var isOpen = false;

  // ── Initialize ──────────────────────────────────────────────
  function init() {
    if (!window.LAB_CHECKS || !Array.isArray(window.LAB_CHECKS) || !window.LAB_CHECKS.length) {
      return;
    }
    injectStyles();
    createButton();
    createPanel();
    bindGlobalEvents();
    setTimeout(function () {
      runChecks();
      if (sessionStorage.getItem('lc-open') === '1') {
        sessionStorage.removeItem('lc-open');
        isOpen = true;
        document.getElementById('lc-panel').classList.add('open');
      }
    }, 400);
  }

  // ── Styles ──────────────────────────────────────────────────
  function injectStyles() {
    if (document.getElementById('lc-styles')) return;

    var css = [
      /* Floating Button */
      '.lc-btn {',
      '  position: fixed;',
      '  bottom: 24px;',
      '  right: 24px;',
      '  width: 56px;',
      '  height: 56px;',
      '  border-radius: 50%;',
      '  background: linear-gradient(135deg, #6366f1, #8b5cf6);',
      '  border: none;',
      '  cursor: pointer;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.45);',
      '  z-index: 99999;',
      '  transition: transform 0.2s, box-shadow 0.2s;',
      '  color: #fff;',
      '  padding: 0;',
      '}',
      '.lc-btn:hover {',
      '  transform: translateY(-2px);',
      '  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.55);',
      '}',
      '.lc-btn svg { width: 26px; height: 26px; }',

      /* Badge */
      '.lc-badge {',
      '  position: absolute;',
      '  top: -6px;',
      '  right: -6px;',
      '  min-width: 22px;',
      '  height: 22px;',
      '  border-radius: 11px;',
      '  font-size: 11px;',
      '  font-weight: 700;',
      '  display: none;',
      '  align-items: center;',
      '  justify-content: center;',
      '  padding: 0 6px;',
      '  color: #fff;',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;',
      '  pointer-events: none;',
      '  border: 2px solid #fff;',
      '}',
      '.lc-badge.err { background: #ef4444; }',
      '.lc-badge.ok  { background: #22c55e; font-size: 13px; }',

      /* Panel */
      '.lc-panel {',
      '  position: fixed;',
      '  bottom: 92px;',
      '  right: 24px;',
      '  width: 420px;',
      '  max-height: 75vh;',
      '  background: #fff;',
      '  border-radius: 16px;',
      '  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0,0,0,0.04);',
      '  z-index: 99999;',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;',
      '  display: flex;',
      '  flex-direction: column;',
      '  overflow: hidden;',
      '  transform: translateY(10px) scale(0.98);',
      '  opacity: 0;',
      '  pointer-events: none;',
      '  transition: transform 0.25s ease, opacity 0.25s ease;',
      '}',
      '.lc-panel.open {',
      '  transform: translateY(0) scale(1);',
      '  opacity: 1;',
      '  pointer-events: auto;',
      '}',

      /* Panel Header */
      '.lc-head {',
      '  padding: 20px 24px 16px;',
      '  background: linear-gradient(135deg, #6366f1, #8b5cf6);',
      '  color: #fff;',
      '}',
      '.lc-head h3 { margin: 0; font-size: 18px; font-weight: 700; }',
      '.lc-head p  { margin: 4px 0 12px; font-size: 13px; opacity: 0.85; }',

      /* Progress Bar */
      '.lc-bar {',
      '  height: 5px;',
      '  background: rgba(255, 255, 255, 0.25);',
      '  border-radius: 3px;',
      '  overflow: hidden;',
      '}',
      '.lc-fill {',
      '  height: 100%;',
      '  width: 0;',
      '  border-radius: 3px;',
      '  background: rgba(255, 255, 255, 0.5);',
      '  transition: width 0.5s ease;',
      '}',
      '.lc-fill.g { background: #4ade80; }',
      '.lc-fill.y { background: #fbbf24; }',
      '.lc-fill.r { background: #f87171; }',

      /* Summary */
      '.lc-sum {',
      '  padding: 12px 24px;',
      '  font-size: 14px;',
      '  font-weight: 600;',
      '  text-align: center;',
      '  border-bottom: 1px solid #f3f4f6;',
      '}',
      '.lc-sum.sg { color: #15803d; background: #f0fdf4; }',
      '.lc-sum.sw { color: #b45309; background: #fffbeb; }',
      '.lc-sum.se { color: #dc2626; background: #fef2f2; }',

      /* Results List */
      '.lc-list {',
      '  flex: 1;',
      '  overflow-y: auto;',
      '  padding: 8px 12px;',
      '  max-height: calc(75vh - 200px);',
      '}',
      '.lc-list::-webkit-scrollbar { width: 6px; }',
      '.lc-list::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 3px; }',

      /* Result Row */
      '.lc-row {',
      '  display: flex;',
      '  align-items: flex-start;',
      '  gap: 10px;',
      '  padding: 10px 12px;',
      '  border-radius: 8px;',
      '  margin-bottom: 4px;',
      '}',
      '.lc-row.p { background: #f0fdf4; }',
      '.lc-row.f { background: #fef2f2; }',

      /* Row Icon */
      '.lc-ico {',
      '  flex-shrink: 0;',
      '  width: 22px;',
      '  height: 22px;',
      '  border-radius: 50%;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  font-size: 12px;',
      '  font-weight: 700;',
      '  margin-top: 1px;',
      '}',
      '.p .lc-ico { background: #dcfce7; color: #16a34a; }',
      '.f .lc-ico { background: #fee2e2; color: #dc2626; }',

      /* Row Text */
      '.lc-txt { flex: 1; min-width: 0; }',
      '.lc-desc { font-size: 13px; font-weight: 600; color: #1f2937; line-height: 1.3; }',
      '.lc-msg  { font-size: 12px; color: #6b7280; margin-top: 2px; line-height: 1.4; }',

      /* Footer */
      '.lc-foot {',
      '  padding: 12px 20px;',
      '  border-top: 1px solid #f3f4f6;',
      '  display: flex;',
      '  gap: 8px;',
      '  justify-content: flex-end;',
      '  background: #fafafa;',
      '}',
      '.lc-foot button {',
      '  padding: 8px 20px;',
      '  border: none;',
      '  border-radius: 8px;',
      '  cursor: pointer;',
      '  font-size: 13px;',
      '  font-weight: 600;',
      '  transition: all 0.15s;',
      '}',
      '.lc-rerun { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; }',
      '.lc-rerun:hover { opacity: 0.9; }',
      '.lc-close { background: #e5e7eb; color: #374151; }',
      '.lc-close:hover { background: #d1d5db; }',

      /* Responsive */
      '@media (max-width: 500px) {',
      '  .lc-panel { right: 12px; left: 12px; width: auto; bottom: 80px; max-height: 60vh; }',
      '  .lc-btn { bottom: 16px; right: 16px; }',
      '}'
    ].join('\n');

    var style = document.createElement('style');
    style.id = 'lc-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // ── Floating Button ─────────────────────────────────────────
  function createButton() {
    if (document.getElementById('lc-btn')) return;

    var btn = document.createElement('button');
    btn.id = 'lc-btn';
    btn.className = 'lc-btn';
    btn.title = 'Check Corrections';
    btn.setAttribute('aria-label', 'Check lab corrections');
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<polyline points="20 6 9 17 4 12"/>' +
      '</svg>' +
      '<span id="lc-badge" class="lc-badge"></span>';

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggle();
    });
    document.body.appendChild(btn);
  }

  // ── Results Panel ───────────────────────────────────────────
  function createPanel() {
    if (document.getElementById('lc-panel')) return;

    var panel = document.createElement('div');
    panel.id = 'lc-panel';
    panel.className = 'lc-panel';
    panel.innerHTML =
      '<div class="lc-head">' +
        '<h3>Lab Corrections</h3>' +
        '<p id="lc-sub">Verifying your work...</p>' +
        '<div class="lc-bar"><div class="lc-fill" id="lc-fill"></div></div>' +
      '</div>' +
      '<div id="lc-sum" class="lc-sum"></div>' +
      '<div class="lc-list" id="lc-list">' +
        '<div style="text-align:center;padding:40px 20px;color:#9ca3af">' +
          '<p style="font-size:28px;margin:0 0 8px">&#128203;</p>' +
          '<p>Running checks...</p>' +
        '</div>' +
      '</div>' +
      '<div class="lc-foot">' +
        '<button class="lc-close" id="lc-close-btn">Close</button>' +
        '<button class="lc-rerun" id="lc-rerun-btn">Recheck</button>' +
      '</div>';

    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    document.body.appendChild(panel);

    document.getElementById('lc-rerun-btn').addEventListener('click', function () {
      sessionStorage.setItem('lc-open', '1');
      location.reload();
    });
    document.getElementById('lc-close-btn').addEventListener('click', toggle);
  }

  // ── Global Events ───────────────────────────────────────────
  function bindGlobalEvents() {
    document.addEventListener('click', function (e) {
      if (!isOpen) return;
      var panel = document.getElementById('lc-panel');
      var btn = document.getElementById('lc-btn');
      if (panel && btn && !panel.contains(e.target) && !btn.contains(e.target)) {
        toggle();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) toggle();
    });
  }

  // ── Toggle Panel ────────────────────────────────────────────
  function toggle() {
    isOpen = !isOpen;
    var panel = document.getElementById('lc-panel');
    if (panel) panel.classList.toggle('open', isOpen);
  }

  // ── Run Checks ──────────────────────────────────────────────
  function runChecks() {
    var checks = window.LAB_CHECKS;
    var results = [];

    for (var i = 0; i < checks.length; i++) {
      try {
        var r = checks[i].check();
        results.push({
          desc: checks[i].description || 'Check',
          ok: !!r.passed,
          msg: r.message || (r.passed ? 'Correct!' : 'Not completed yet')
        });
      } catch (err) {
        results.push({
          desc: checks[i].description || 'Check',
          ok: false,
          msg: 'Error: ' + err.message
        });
      }
    }

    render(results);
  }

  // ── Render Results ──────────────────────────────────────────
  function render(results) {
    var passed = 0;
    for (var i = 0; i < results.length; i++) {
      if (results[i].ok) passed++;
    }
    var total = results.length;
    var failed = total - passed;
    var pct = total > 0 ? Math.round((passed / total) * 100) : 0;

    // Subtitle
    document.getElementById('lc-sub').textContent =
      passed + ' of ' + total + ' completed (' + pct + '%)';

    // Progress bar
    var fill = document.getElementById('lc-fill');
    fill.style.width = pct + '%';
    fill.className = 'lc-fill' + (pct === 100 ? ' g' : pct >= 50 ? ' y' : ' r');

    // Summary
    var sum = document.getElementById('lc-sum');
    if (pct === 100) {
      sum.className = 'lc-sum sg';
      sum.textContent = 'All TODOs completed! Great job!';
    } else if (pct >= 70) {
      sum.className = 'lc-sum sw';
      sum.textContent = 'Almost there! ' + failed + ' item' + (failed !== 1 ? 's' : '') + ' remaining.';
    } else {
      sum.className = 'lc-sum se';
      sum.textContent = failed + ' item' + (failed !== 1 ? 's' : '') + ' need attention. Keep going!';
    }

    // Badge
    var badge = document.getElementById('lc-badge');
    badge.style.display = 'flex';
    if (failed > 0) {
      badge.textContent = failed;
      badge.className = 'lc-badge err';
    } else {
      badge.innerHTML = '&#10003;';
      badge.className = 'lc-badge ok';
    }

    // Results list
    var html = '';
    for (var i = 0; i < results.length; i++) {
      var r = results[i];
      html +=
        '<div class="lc-row ' + (r.ok ? 'p' : 'f') + '">' +
          '<div class="lc-ico">' + (r.ok ? '&#10003;' : '&#10007;') + '</div>' +
          '<div class="lc-txt">' +
            '<div class="lc-desc">' + esc(r.desc) + '</div>' +
            (r.msg ? '<div class="lc-msg">' + esc(r.msg) + '</div>' : '') +
          '</div>' +
        '</div>';
    }
    document.getElementById('lc-list').innerHTML = html;
  }

  // ── Utility ─────────────────────────────────────────────────
  function esc(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  // ── Bootstrap ───────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
