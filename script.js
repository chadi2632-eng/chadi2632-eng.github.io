/**
 * CHADI CHERIF EMILE — SOC ANALYST & DETECTION ENGINEERING PORTFOLIO
 * Interactive Modules:
 * 1. Live UTC Clock
 * 2. Metric Counters
 * 3. Simulated Live SIEM Telemetry Stream
 * 4. Expandable Case Study Dossiers + Category Filters + Expand/Collapse All
 * 5. Theme Switcher (Architectural Paper / Obsidian Dossier)
 * 6. Screenshot Lightbox & One-Click Code Copy
 * 7. Contact Clipboard & Toast Notifications
 * 8. Mobile Navigation
 */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initUtcClock();
    initMetricCounters();
    initSiemAlertStreamer();
    initProjectAccordion();
    initProjectFilters();
    initCodeCopyButtons();
    initImageLightbox();
    initContactAndToast();
    initMobileMenu();
});

/* ===================================================================
   1. THEME SWITCHER (PAPER DEFAULT / OBSIDIAN)
   =================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;
    if (!toggleBtn) return;

    const saved = localStorage.getItem('soc_portfolio_theme') || 'paper';
    applyTheme(saved);

    toggleBtn.addEventListener('click', () => {
        const current = htmlEl.getAttribute('data-theme') || 'paper';
        const next = current === 'paper' ? 'obsidian' : 'paper';
        applyTheme(next);
        localStorage.setItem('soc_portfolio_theme', next);
    });

    function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        const label = toggleBtn.querySelector('.theme-label');
        if (label) {
            label.textContent = theme === 'paper' ? 'OBSIDIAN' : 'PAPER';
        }
    }
}

/* ===================================================================
   2. LIVE UTC CLOCK (Standard for 24/7 Global SOC Operations)
   =================================================================== */
function initUtcClock() {
    const clockEl = document.getElementById('utcClock');
    if (!clockEl) return;

    function update() {
        const now = new Date();
        const hours = String(now.getUTCHours()).padStart(2, '0');
        const minutes = String(now.getUTCMinutes()).padStart(2, '0');
        const seconds = String(now.getUTCSeconds()).padStart(2, '0');
        clockEl.textContent = `UTC ${hours}:${minutes}:${seconds}`;
    }

    update();
    setInterval(update, 1000);
}

/* ===================================================================
   3. METRIC COUNTER ANIMATIONS
   =================================================================== */
function initMetricCounters() {
    const counters = document.querySelectorAll('.metric-number');
    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach(counter => {
                    const target = Number(counter.getAttribute('data-target') || 0);
                    const suffix = counter.getAttribute('data-suffix') || '';
                    const pad = Number(counter.getAttribute('data-pad') || 0);
                    const duration = 900;
                    const stepTime = 20;
                    const steps = duration / stepTime;
                    const increment = target / steps;
                    let current = 0;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            const formatted = pad > 0 ? String(target).padStart(pad, '0') : target.toLocaleString();
                            counter.textContent = formatted + suffix;
                            clearInterval(timer);
                        } else {
                            const val = Math.floor(current);
                            const formatted = pad > 0 ? String(val).padStart(pad, '0') : val.toLocaleString();
                            counter.textContent = formatted;
                        }
                    }, stepTime);
                });
            }
        });
    }, { threshold: 0.25 });

    const metricsSection = document.querySelector('.metrics-section');
    if (metricsSection) observer.observe(metricsSection);
}

/* ===================================================================
   4. SIMULATED LIVE SIEM TELEMETRY STREAM
   =================================================================== */
function initSiemAlertStreamer() {
    const streamContainer = document.getElementById('siemAlertStream');
    const logCounter = document.getElementById('siemEventCount');
    if (!streamContainer) return;

    let baseLogCount = 1420;

    const alertPool = [
        {
            severity: 'critical',
            title: 'T1059.001 // Encoded PowerShell Execution',
            src: '10.0.10.45 (WS-FIN-02)',
            event: 'Sysmon Event ID 1: Process Creation',
            action: 'EDR: Isolated Endpoint & Terminated PID 4820'
        },
        {
            severity: 'high',
            title: 'T1558.003 // Kerberoasting Ticket Request',
            src: '10.0.10.12 (WS-DEV-08)',
            event: 'Windows Event ID 4769: Ticket Options 0x40810000',
            action: 'SIEM: Alert Triaged — Service Account Disabled'
        },
        {
            severity: 'critical',
            title: 'T1003.001 // LSASS Memory Access Detected',
            src: '10.0.10.88 (WS-HR-04)',
            event: 'Sysmon Event ID 10: GrantedAccess 0x1010',
            action: 'EDR: Handle Blocked & Escalated to Tier 2'
        },
        {
            severity: 'medium',
            title: 'T1071.001 // High-Frequency SSL C2 Beaconing',
            src: '10.0.20.15 -> 185.220.101.4:443',
            event: 'Zeek / Suricata IDS: Jitter < 2% (45m window)',
            action: 'Firewall: Perimeter IP Blacklisted'
        },
        {
            severity: 'high',
            title: 'T1566.001 // Weaponized Attachment Quarantined',
            src: 'smtp-gw01 [inbound@external.com]',
            event: 'Mail Gateway: Malicious HTML/Macro Artifact',
            action: 'Sandbox: Quarantined & Sender Domain Blocked'
        },
        {
            severity: 'low',
            title: 'T1110.001 // Password Spray Attempt Throttled',
            src: '45.154.255.82 -> ADFS Proxy',
            event: 'Entra ID: 15 accounts targeted',
            action: 'Conditional Access: Geo-block & MFA Enforced'
        }
    ];

    for (let i = 0; i < 3; i++) {
        appendAlert(alertPool[i]);
    }

    let alertIndex = 3;
    let streamVisible = true;

    const siemPanel = streamContainer.closest('.siem-panel');
    if (siemPanel && 'IntersectionObserver' in window) {
        const visObserver = new IntersectionObserver((entries) => {
            streamVisible = entries[0] ? entries[0].isIntersecting : true;
        }, { threshold: 0.05 });
        visObserver.observe(siemPanel);
    }

    setInterval(() => {
        if (!streamVisible || document.hidden) return;
        const alert = alertPool[alertIndex % alertPool.length];
        appendAlert(alert);
        alertIndex++;

        baseLogCount += Math.floor(Math.random() * 5) + 1;
        if (logCounter) {
            logCounter.textContent = `LOGS STREAMED: ${baseLogCount.toLocaleString()}`;
        }
    }, 4500);

    function appendAlert(alert) {
        const now = new Date();
        const timeStr = now.toISOString().substring(11, 19);

        const entry = document.createElement('div');
        entry.className = `siem-log-entry ${alert.severity}`;
        entry.innerHTML = `
            <div class="log-meta">
                <span class="log-severity ${alert.severity}">[${alert.severity.toUpperCase()}]</span>
                <span class="log-timestamp">${timeStr} UTC</span>
            </div>
            <div class="log-title">${alert.title}</div>
            <div class="log-details">
                <span>SRC: ${alert.src}</span>
                <span>EVT: ${alert.event}</span>
                <span class="log-action-line">ACT: ${alert.action}</span>
            </div>
        `;

        streamContainer.prepend(entry);

        if (streamContainer.children.length > 4) {
            streamContainer.removeChild(streamContainer.lastChild);
        }
    }
}

/* ===================================================================
   5. EXPANDABLE CASE STUDY DOSSIER ACCORDION
   =================================================================== */
function setCardExpanded(card, expand) {
    if (!card) return;
    const toggleBtnText = card.querySelector('.zip-btn-text');
    if (expand) {
        card.classList.add('expanded');
        if (toggleBtnText) toggleBtnText.textContent = 'Close Case';
    } else {
        card.classList.remove('expanded');
        if (toggleBtnText) toggleBtnText.textContent = 'Open Case';
    }
}

function toggleProject(projectId) {
    const card = document.getElementById(projectId);
    if (!card) return;
    const isExpanded = card.classList.contains('expanded');
    setCardExpanded(card, !isExpanded);
}

function initProjectAccordion() {
    window.toggleProject = toggleProject;

    const cards = document.querySelectorAll('.project-zip-card');
    cards.forEach(card => {
        const header = card.querySelector('.project-zip-header');
        if (header) {
            header.setAttribute('tabindex', '0');
            header.setAttribute('role', 'button');
            header.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleProject(card.id);
                }
            });
        }
    });

    const expandAllBtn = document.getElementById('expandAllBtn');
    const collapseAllBtn = document.getElementById('collapseAllBtn');

    if (expandAllBtn) {
        expandAllBtn.addEventListener('click', () => {
            cards.forEach(c => {
                if (!c.classList.contains('hidden-by-filter')) {
                    setCardExpanded(c, true);
                }
            });
        });
    }

    if (collapseAllBtn) {
        collapseAllBtn.addEventListener('click', () => {
            cards.forEach(c => setCardExpanded(c, false));
        });
    }
}

/* ===================================================================
   6. CASE STUDY CATEGORY FILTERS
   =================================================================== */
function initProjectFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.project-zip-card');
    if (!tabs.length || !cards.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.getAttribute('data-filter');
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            cards.forEach(card => {
                const cats = (card.getAttribute('data-category') || '').split(' ');
                if (filter === 'all' || cats.includes(filter)) {
                    card.classList.remove('hidden-by-filter');
                } else {
                    card.classList.add('hidden-by-filter');
                }
            });
        });
    });
}

/* ===================================================================
   7. ONE-CLICK COPY BUTTONS FOR CODE / RULE BLOCKS
   =================================================================== */
function initCodeCopyButtons() {
    const boxes = document.querySelectorAll('.xml-box-styled');
    boxes.forEach(box => {
        const pre = box.querySelector('pre');
        if (!pre) return;

        const header = document.createElement('div');
        header.className = 'code-box-header';

        const label = document.createElement('span');
        label.textContent = box.getAttribute('data-lang') || 'TECHNICAL ARTIFACT';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'copy-code-btn';
        btn.textContent = 'Copy';

        btn.addEventListener('click', () => {
            navigator.clipboard.writeText(pre.innerText).then(() => {
                btn.textContent = 'Copied';
                setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
            }).catch(() => {
                showToast('Unable to copy snippet.');
            });
        });

        header.appendChild(label);
        header.appendChild(btn);
        box.prepend(header);
    });
}

/* ===================================================================
   8. SCREENSHOT LIGHTBOX MODAL
   =================================================================== */
function initImageLightbox() {
    const modal = document.getElementById('lightboxModal');
    const modalImg = document.getElementById('lightboxImg');
    const modalCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    if (!modal || !modalImg) return;

    document.querySelectorAll('.project-screenshot').forEach(img => {
        img.decoding = 'async';
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            modalImg.alt = img.alt || 'Evidence Screenshot';
            const wrapper = img.closest('.project-img-wrapper');
            const cap = wrapper ? wrapper.querySelector('.img-caption') : null;
            if (modalCaption) {
                modalCaption.textContent = cap ? cap.textContent : img.alt;
            }
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
}

/* ===================================================================
   9. CONTACT & TOAST NOTIFICATION
   =================================================================== */
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2800);
}

function initContactAndToast() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const emailText = document.getElementById('emailText');
    if (!copyBtn || !emailText) return;

    copyBtn.addEventListener('click', () => {
        const textToCopy = emailText.textContent.trim();
        navigator.clipboard.writeText(textToCopy).then(() => {
            showToast('Email address copied to clipboard.');
        }).catch(() => {
            showToast('Failed to copy email address.');
        });
    });
}

/* ===================================================================
   10. MOBILE NAVIGATION MENU
   =================================================================== */
function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-item, .nav-btn').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}
