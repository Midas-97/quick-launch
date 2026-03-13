/**
 * Quick Launch — Hub de Módulos Quick
 * Author: O Vilão Midas
 * Foundry VTT v12/v13
 */
'use strict';

const QL_ID = 'quick-launch';

/* ══════════════════════════════════════════════════════════════════════════
   i18n helper
   ══════════════════════════════════════════════════════════════════════════ */
const QL_FALLBACK = {
  'en': {
    'QL.Sidebar.Tooltip'    : 'Quick Launch — Module Hub',
    'QL.App.Title'          : 'Quick Launch',
    'QL.App.Subtitle'       : 'YOUR QUICK COLLECTION',
    'QL.Card.Open'          : 'Open',
    'QL.Card.Locked'        : 'Not Installed',
    'QL.Card.GetModule'     : 'Get on Patreon',
    'QL.Card.Installed'     : 'Installed',
    'QL.Card.Version'       : 'v',
    'QL.Notify.NotInstalled': 'Module not installed. Get it on Patreon!',
    'QL.Notify.Opening'     : 'Opening',
    'QL.Footer.By'          : 'Midas Collection',
    'QL.Footer.Patreon'     : 'Get more modules on Patreon',
    'QL.Stats.Installed'    : 'Installed',
    'QL.Stats.Locked'       : 'Locked',
  },
  'pt-BR': {
    'QL.Sidebar.Tooltip'    : 'Quick Launch — Hub de Módulos',
    'QL.App.Title'          : 'Quick Launch',
    'QL.App.Subtitle'       : 'SUA COLEÇÃO QUICK',
    'QL.Card.Open'          : 'Abrir',
    'QL.Card.Locked'        : 'Não Instalado',
    'QL.Card.GetModule'     : 'Obter no Patreon',
    'QL.Card.Installed'     : 'Instalado',
    'QL.Card.Version'       : 'v',
    'QL.Notify.NotInstalled': 'Módulo não instalado. Obtenha no Patreon!',
    'QL.Notify.Opening'     : 'Abrindo',
    'QL.Footer.By'          : 'Coleção Midas',
    'QL.Footer.Patreon'     : 'Mais módulos no Patreon',
    'QL.Stats.Installed'    : 'Instalados',
    'QL.Stats.Locked'       : 'Bloqueados',
  }
};

function ql18n(key) {
  try {
    const t = game.i18n.localize(key);
    if (t && t !== key) return t;
  } catch (_) {}
  const lang = (game?.i18n?.lang ?? 'en');
  const dict = QL_FALLBACK[lang] ?? QL_FALLBACK['en'];
  return dict[key] ?? key;
}

/* ══════════════════════════════════════════════════════════════════════════
   REGISTRY
   globalCall  — chama a API JS global do módulo diretamente (preferível)
   btnSelector — clica no botão da sidebar (fallback se botão ainda existe)
   shortcut    — simula atalho de teclado como último recurso
   ══════════════════════════════════════════════════════════════════════════ */
const QL_REGISTRY = [
  {
    id          : 'quick-initiative',
    title       : 'Quick Initiative Pro',
    description : 'Sistema de iniciativa épico com banner visual, dados animados e tracker de combate em carrossel.',
    icon        : 'fa-solid fa-swords',
    color       : '#c0392b',
    colorBg     : 'rgba(192, 57, 43, 0.15)',
    shortcut    : 'Ctrl+I',
    btnSelector : '#qi-scene-btn button',
    globalCall  : () => window.QuickInitiative?.openApp?.(),
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
  {
    id          : 'quick-crafting',
    title       : 'Quick Crafting Pro',
    description : 'Sistema de criação e combinação de itens com visual épico. Crie itens, poções e combine ingredientes.',
    icon        : 'fa-solid fa-flask',
    color       : '#c9a227',
    colorBg     : 'rgba(201, 162, 39, 0.15)',
    shortcut    : 'Ctrl+K',
    btnSelector : null,
    globalCall  : () => window.QuickCrafting?.openApp?.(),
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
  {
    id          : 'quick-time',
    title       : 'Quick Time Pro',
    description : 'Gerenciador de tempo profissional com múltiplos cronômetros, alarmes e controle de tempo de campanha.',
    icon        : 'fa-solid fa-clock',
    color       : '#2980b9',
    colorBg     : 'rgba(41, 128, 185, 0.15)',
    shortcut    : 'Ctrl+E',
    btnSelector : null,
    globalCall  : () => { if (window.QuickTime?.openApp) window.QuickTime.openApp(); else throw new Error('no openApp'); },
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
  {
    id          : 'quick-travel',
    title       : 'Quick Travel Pro',
    description : 'Navegação imersiva entre cenas através de portais interativos no mapa com animações cinematográficas.',
    icon        : 'fa-solid fa-map-location-dot',
    color       : '#8e44ad',
    colorBg     : 'rgba(142, 68, 173, 0.15)',
    shortcut    : null,
    btnSelector : '#qt-scene-btn button',
    globalCall  : () => window.QuickTravel?.openApp?.(),
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
  {
    id          : 'quick-translate',
    title       : 'Quick Translate',
    description : 'Tradução instantânea profissional integrada ao Foundry VTT. Traduz textos, fichas e diálogos em tempo real.',
    icon        : 'fa-solid fa-language',
    color       : '#27ae60',
    colorBg     : 'rgba(39, 174, 96, 0.15)',
    shortcut    : null,
    btnSelector : '#qtl-scene-btn button',
    globalCall  : () => window.QuickTranslate?.openApp?.(),
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
  {
    id          : 'quick-weather',
    title       : 'Quick Weather',
    description : 'Clima dinâmico e imersivo com efeitos visuais de chuva, neve e tempestades diretamente no canvas.',
    icon        : 'fa-solid fa-cloud-bolt',
    color       : '#16a085',
    colorBg     : 'rgba(22, 160, 133, 0.15)',
    shortcut    : null,
    btnSelector : '#qw-scene-btn button',
    globalCall  : () => window.QuickWeather?.openApp?.(),
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
  {
    id          : 'quick-loot',
    title       : 'Quick Loot',
    description : 'Sistema de loot visual e cinematográfico. Abra baús com animação, distribua itens com drag-and-drop.',
    icon        : 'fa-solid fa-treasure-chest',
    color       : '#d4ac0d',
    colorBg     : 'rgba(212, 172, 13, 0.15)',
    shortcut    : null,
    btnSelector : '#qloot-scene-btn button',
    globalCall  : () => window.QuickLoot?.openApp?.(),
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
  {
    id          : 'quick-music',
    title       : 'Quick Music',
    description : 'Controle de playlist e trilha sonora com interface visual. DJ mode para o Mestre com transições suaves.',
    icon        : 'fa-solid fa-music',
    color       : '#e74c3c',
    colorBg     : 'rgba(231, 76, 60, 0.15)',
    shortcut    : null,
    btnSelector : '#qm-scene-btn button',
    globalCall  : () => window.QuickMusic?.openApp?.(),
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
  {
    id          : 'quick-notes',
    title       : 'Quick Notes',
    description : 'Sistema de notas rápidas para jogadores e mestres com categorias, busca e compartilhamento instantâneo.',
    icon        : 'fa-solid fa-note-sticky',
    color       : '#f39c12',
    colorBg     : 'rgba(243, 156, 18, 0.15)',
    shortcut    : null,
    btnSelector : '#qn-scene-btn button',
    globalCall  : () => window.QuickNotes?.openApp?.(),
    patreonUrl  : 'https://www.patreon.com/cw/Midas316',
  },
];

/* ══════════════════════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════════════════════ */
function _isInstalled(moduleId) {
  const mod = game.modules.get(moduleId);
  return mod?.active === true;
}

function _getVersion(moduleId) {
  const mod = game.modules.get(moduleId);
  return mod?.version ?? mod?.data?.version ?? null;
}

/* ── Abre o módulo ────────────────────────────────────────────────────────
   Prioridade:
   1. globalCall  — API JS direta (mais confiável, funciona sem botão sidebar)
   2. btnSelector — clica no botão da sidebar
   3. shortcut    — simula atalho de teclado
   ─────────────────────────────────────────────────────────────────────── */
function _openModule(entry) {
  QuickLaunch._closeHub();

  setTimeout(() => {
    // 1) Chamada direta à API JS do módulo
    if (entry.globalCall) {
      try {
        entry.globalCall();
        return; // chamou a função — para aqui, independente do retorno
      } catch(e) {
        console.warn(`[Quick Launch] globalCall falhou para ${entry.id}:`, e);
      }
    }

    // 2) Botão da sidebar
    if (entry.btnSelector) {
      const btn = document.querySelector(entry.btnSelector);
      if (btn) { btn.click(); return; }
    }

    // 3) Atalho de teclado — apenas no window (onde os módulos escutam)
    if (entry.shortcut) {
      const parts = entry.shortcut.split('+');
      window.dispatchEvent(new KeyboardEvent('keydown', {
        key      : parts[parts.length - 1],
        ctrlKey  : parts.includes('Ctrl'),
        shiftKey : parts.includes('Shift'),
        bubbles  : true,
        cancelable: true,
      }));
      return;
    }

    ui.notifications.warn(`${ql18n('QL.Notify.Opening')} ${entry.title}…`);
  }, 50);
}

/* ══════════════════════════════════════════════════════════════════════════
   HUB
   ══════════════════════════════════════════════════════════════════════════ */
const QuickLaunch = {

  _hubEl     : null,
  _backdropEl: null,

  openHub() {
    if (document.getElementById('quick-launch-app')) {
      this._closeHub();
      return;
    }

    const installed = QL_REGISTRY.filter(m => _isInstalled(m.id)).length;
    const locked    = QL_REGISTRY.length - installed;

    const app = document.createElement('div');
    app.id    = 'quick-launch-app';
    app.setAttribute('role', 'dialog');
    app.setAttribute('aria-modal', 'true');

    app.innerHTML = `
      <div class="ql-header">
        <div class="ql-header-left">
          <div class="ql-logo">QL</div>
          <div class="ql-title-group">
            <h2 class="ql-title">${ql18n('QL.App.Title')}</h2>
            <p class="ql-subtitle">${ql18n('QL.App.Subtitle')}</p>
          </div>
        </div>
        <div class="ql-stats">
          <div class="ql-stat installed">
            <span class="ql-stat-value">${installed}</span>
            <span class="ql-stat-label">${ql18n('QL.Stats.Installed')}</span>
          </div>
          <div class="ql-stat-divider"></div>
          <div class="ql-stat locked">
            <span class="ql-stat-value">${locked}</span>
            <span class="ql-stat-label">${ql18n('QL.Stats.Locked')}</span>
          </div>
        </div>
        <button class="ql-close-btn" id="ql-close-btn" aria-label="Fechar">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="ql-grid-wrapper">
        <div class="ql-grid" id="ql-grid"></div>
      </div>

      <div class="ql-footer">
        <span class="ql-footer-text">⚡ ${ql18n('QL.Footer.By')} · O Vilão Midas</span>
        <a class="ql-footer-link" href="https://www.patreon.com/cw/Midas316" target="_blank">
          <i class="fa-brands fa-patreon"></i>
          ${ql18n('QL.Footer.Patreon')}
        </a>
      </div>
    `;

    document.body.appendChild(app);
    this._hubEl = app;

    app.querySelector('#ql-close-btn').addEventListener('click', () => this._closeHub());
    this._escHandler = (e) => { if (e.key === 'Escape') this._closeHub(); };
    document.addEventListener('keydown', this._escHandler);

    const grid = app.querySelector('#ql-grid');
    for (const entry of QL_REGISTRY) {
      grid.appendChild(this._buildCard(entry));
    }
  },

  _buildCard(entry) {
    const active  = _isInstalled(entry.id);
    const version = _getVersion(entry.id);

    const card = document.createElement('div');
    card.className = `ql-card ${active ? 'installed' : 'locked'}`;
    card.innerHTML += `<div class="ql-card-accent" style="background:${entry.color};"></div>`;

    if (active) {
      card.addEventListener('mouseenter', () => {
        card.style.boxShadow   = `0 6px 28px rgba(0,0,0,0.5), 0 0 0 1px ${entry.color}40`;
        card.style.borderColor = `${entry.color}35`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.boxShadow   = '';
        card.style.borderColor = '';
      });
    }

    const versionStr   = version ? `${ql18n('QL.Card.Version')}${version}` : '';
    const badgeClass   = active ? 'installed' : 'locked';
    const badgeLabel   = active ? ql18n('QL.Card.Installed') : ql18n('QL.Card.Locked');
    const shortcutHtml = entry.shortcut
      ? `<span class="ql-card-shortcut"><kbd class="ql-kbd">${entry.shortcut}</kbd></span>`
      : '';

    card.innerHTML += `
      <div class="ql-card-inner">
        <div class="ql-card-top">
          <div class="ql-card-icon" style="background:${entry.colorBg}; color:${entry.color}; box-shadow:0 0 14px ${entry.color}22;">
            <i class="${entry.icon}"></i>
          </div>
          <div class="ql-card-info">
            <div class="ql-card-title">${entry.title}</div>
            <div class="ql-card-version">${versionStr}</div>
          </div>
          <span class="ql-card-badge ${badgeClass}">${badgeLabel}</span>
        </div>
        <p class="ql-card-desc">${entry.description}</p>
        <div class="ql-card-actions">
          ${active
            ? `<button class="ql-btn ql-btn-open" data-action="open" style="color:${entry.color}; border-color:${entry.color}28; background:${entry.colorBg};">
                 <i class="${entry.icon}" style="font-size:10px;"></i>
                 ${ql18n('QL.Card.Open')} ${shortcutHtml}
               </button>`
            : `<button class="ql-btn ql-btn-locked-open" disabled>
                 <i class="fa-solid fa-lock" style="font-size:10px; opacity:0.5;"></i>
                 ${ql18n('QL.Card.Locked')}
               </button>
               <button class="ql-btn ql-btn-patreon" data-action="patreon" title="${ql18n('QL.Card.GetModule')}">
                 <i class="fa-brands fa-patreon" style="font-size:12px;"></i>
               </button>`
          }
        </div>
      </div>
    `;

    if (!active) {
      const lockEl = document.createElement('div');
      lockEl.className = 'ql-lock-overlay';
      lockEl.innerHTML = '<i class="fa-solid fa-lock"></i>';
      card.appendChild(lockEl);
    }

    const openBtn = card.querySelector('[data-action="open"]');
    if (openBtn) {
      openBtn.addEventListener('click', (e) => { e.stopPropagation(); _openModule(entry); });
      card.addEventListener('click', () => _openModule(entry));
    }

    const patreonBtn = card.querySelector('[data-action="patreon"]');
    if (patreonBtn) {
      patreonBtn.style.pointerEvents = 'auto';
      patreonBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.open(entry.patreonUrl ?? 'https://www.patreon.com/cw/Midas316', '_blank');
      });
    }

    return card;
  },

  _closeHub() {
    if (this._hubEl)      { this._hubEl.remove();      this._hubEl      = null; }
    if (this._backdropEl) { this._backdropEl.remove(); this._backdropEl = null; }
    if (this._escHandler) {
      document.removeEventListener('keydown', this._escHandler);
      this._escHandler = null;
    }
  },

  init()  { console.log('%c[Quick Launch] %cHub iniciado.', 'color:#ffd640;font-weight:bold', 'color:#aaa'); },
  ready() { setTimeout(_injectQLButton, 500); },
};

/* ══════════════════════════════════════════════════════════════════════════
   SIDEBAR BUTTON
   ══════════════════════════════════════════════════════════════════════════ */
function _injectQLButton() {
  document.getElementById('ql-scene-btn')?.remove();

  const menu =
    document.querySelector('#scene-controls-layers') ||
    document.querySelector('#controls > ol.main-controls') ||
    document.querySelector('#controls ol');

  if (!menu) return;

  const li  = document.createElement('li');
  li.id     = 'ql-scene-btn';

  const btn = document.createElement('button');
  btn.type      = 'button';
  btn.className = 'control ui-control layer icon ql-launch-btn';
  btn.setAttribute('data-tooltip', ql18n('QL.Sidebar.Tooltip'));
  btn.setAttribute('aria-label',   'Quick Launch');
  btn.setAttribute('aria-pressed', 'false');
  btn.setAttribute('data-action',  'control');
  btn.setAttribute('data-control', 'quick-launch');

  btn.style.setProperty('color',       '#ffd640', 'important');
  btn.style.setProperty('text-shadow', '0 0 8px rgba(255,215,64,0.55)', 'important');

  btn.addEventListener('mouseenter', () => {
    btn.style.setProperty('color',       '#ffe680', 'important');
    btn.style.setProperty('text-shadow', '0 0 16px rgba(255,215,64,0.9)', 'important');
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.setProperty('color',       '#ffd640', 'important');
    btn.style.setProperty('text-shadow', '0 0 8px rgba(255,215,64,0.55)', 'important');
  });
  btn.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    btn.setAttribute('aria-pressed', 'false');
    QuickLaunch.openHub();
  });

  li.appendChild(btn);
  menu.appendChild(li);
}

Hooks.on('renderSceneControls', () => setTimeout(_injectQLButton, 70));
Hooks.once('ready', () => setTimeout(_injectQLButton, 500));
Hooks.once('init',  () => QuickLaunch.init());
Hooks.once('ready', () => QuickLaunch.ready());