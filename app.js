(() => {
  'use strict';

  /* ---------- Sticky Navbar Scroll Effect ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Smooth Scroll Reveal (with reliable mobile fallback) ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const checkReveal = () => {
    const triggerBottom = window.innerHeight + 60;
    revealEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add('is-visible');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', checkReveal, { passive: true });
    window.addEventListener('resize', checkReveal, { passive: true });
    checkReveal();
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Mega Menu Dropdowns ---------- */
  const triggers = document.querySelectorAll('.nav-trigger');
  const menus = document.querySelectorAll('.mega-menu');

  const closeAllMenus = () => {
    triggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    menus.forEach((m) => { m.hidden = true; });
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = btn.getAttribute('data-menu');
      const targetMenu = document.getElementById(targetId);
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      closeAllMenus();
      if (!isOpen && targetMenu) {
        btn.setAttribute('aria-expanded', 'true');
        targetMenu.hidden = false;
      }
    });
  });

  document.querySelectorAll('[data-close-menu]').forEach((el) => {
    el.addEventListener('click', closeAllMenus);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      closeAllMenus();
    }
  });

  /* ---------- Mobile Drawer ---------- */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      const open = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      hamburgerBtn.setAttribute('aria-expanded', String(!open));
      mobileDrawer.hidden = open;
      document.body.style.overflow = open ? '' : 'hidden';
    });

    document.querySelectorAll('[data-close-mobile]').forEach((el) => {
      el.addEventListener('click', () => {
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Hero Mini-Interactions ---------- */
  document.querySelectorAll('[data-version-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ver = btn.getAttribute('data-version-btn');
      document.querySelectorAll('[data-version-row]').forEach((row) => {
        row.classList.remove('is-active');
        const badge = row.querySelector('.status-pill-ok, .badge-muted');
        const actionBtn = row.querySelector('[data-version-btn]');
        const rowVer = actionBtn ? actionBtn.getAttribute('data-version-btn') : '';
        if (rowVer === ver) {
          row.classList.add('is-active');
          if (badge) {
            badge.className = 'status-pill-ok';
            badge.textContent = 'Faol';
          }
          if (actionBtn) actionBtn.textContent = 'Faol';
        } else {
          if (badge) {
            badge.className = 'badge-muted';
            badge.textContent = 'Arxiv';
          }
          if (actionBtn) actionBtn.textContent = 'Yoqish';
        }
      });
    });
  });

  const heroPromptAnswer = document.getElementById('heroPromptAnswer');
  const heroPrompts = {
    stress: 'Tushum <strong>−20%</strong> tushganda ham DSCR <span class="mono">1.42x</span> darajada qoladi (minimal 1.10x dan yuqori).',
    limit: 'DSCR ≥ 1.25x va Debt/EBITDA ≤ 3.5x talabida maksimal xavfsiz limit: <span class="mono">$285,000</span>.'
  };

  document.querySelectorAll('[data-hero-prompt]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-hero-prompt');
      document.querySelectorAll('[data-hero-prompt]').forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      if (heroPromptAnswer && heroPrompts[key]) {
        heroPromptAnswer.innerHTML = heroPrompts[key];
      }
    });
  });

  /* ---------- Platform Node Visual Summary (Clean Executive Cards) ---------- */
  const nodeData = {
    input: {
      title: '1-qadam · 1C 8.3 va bank ma’lumotlarini yuklash',
      badge: '1 daqiqa',
      desc: 'Foydalanuvchi 1C oborotkasini, 12 oylik bank ko‘chirmasini va kredit so‘rovining 4 ta asosiy parametrini kiritadi.',
      chips: [
        { k: 'Kirish fayli', v: '1C 8.3 (.xlsx / .csv)' },
        { k: 'Bank tahlili', v: '12 oylik aylanma' },
        { k: 'Kredit so‘rovi', v: 'Summa · Foiz · Muddat' }
      ]
    },
    acca: {
      title: '2-qadam · 21-sonli BHMS dan MHXS ga o‘tkazish',
      badge: 'Balans: 0.00% ✓',
      desc: 'Tizim schyotlarni xalqaro P&L, Balans va Cash Flow qatorlariga yig‘adi hamda aktiv-passiv tengligini tekshiradi.',
      chips: [
        { k: 'Standart', v: 'MHXS & Yangi MHMS' },
        { k: 'Validatsiya', v: '±0.1% aniqlik nazorati' },
        { k: 'Audit Trail', v: '1C manba schyotlari' }
      ]
    },
    cfa: {
      title: '3-qadam · 0–1000 CFA Skoring va Stress-Test',
      badge: '765 / 1000 · A−',
      desc: 'Aniq formulalar asosida DSCR, Debt/EBITDA, Altman Z\'\'-Score hamda sotuv −20% / foiz +3% shoklari hisoblanadi.',
      chips: [
        { k: 'Koeffitsiyentlar', v: '40% og‘irlik (DSCR 1.68x)' },
        { k: 'Stress-Test', v: '25% og‘irlik (O‘tdi ✓)' },
        { k: 'Altman Z\'\'', v: '6.14 · Xavfsiz zona' }
      ]
    },
    output: {
      title: '4-qadam · Bank-Ready Credit Memo va Limit',
      badge: 'Tayyor PDF',
      desc: 'Bank kredit qo‘mitasi uchun asoslangan xulosa va maksimal xavfsiz kredit summasi avtomatik chiqariladi.',
      chips: [
        { k: 'Qaror tavsiyasi', v: 'Tasdiqlash (A−)' },
        { k: 'Maks. xavfsiz limit', v: '$220,000' },
        { k: 'Hujjat formati', v: 'Credit Memo PDF' }
      ]
    }
  };

  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorBadge = document.getElementById('inspectorBadge');
  const inspectorDesc = document.getElementById('inspectorDesc');
  const inspectorChips = document.getElementById('inspectorChips');

  document.querySelectorAll('[data-node]').forEach((nodeBtn) => {
    nodeBtn.addEventListener('click', () => {
      const key = nodeBtn.getAttribute('data-node');
      const info = nodeData[key];
      if (!info) return;
      document.querySelectorAll('[data-node]').forEach((n) => n.classList.remove('is-selected'));
      nodeBtn.classList.add('is-selected');
      if (inspectorTitle) inspectorTitle.textContent = info.title;
      if (inspectorBadge) inspectorBadge.textContent = info.badge;
      if (inspectorDesc) inspectorDesc.textContent = info.desc;
      if (inspectorChips) {
        inspectorChips.innerHTML = info.chips
          .map((c) => `<div class="ins-chip"><span>${c.k}</span><strong>${c.v}</strong></div>`)
          .join('');
      }
    });
  });

  /* ---------- Stress-Test Widget in Platform Bento ---------- */
  const stressScenarios = {
    base: { dscr: '1.68x', dscrW: '78%', debt: '2.10x', debtW: '52%', status: 'Minimal 1.10x talabidan o‘tdi ✓', warn: false },
    rev: { dscr: '1.22x', dscrW: '54%', debt: '2.85x', debtW: '72%', status: '−20% tushum shokida ham barqaror ✓', warn: false },
    rate: { dscr: '1.49x', dscrW: '68%', debt: '2.10x', debtW: '52%', status: '+3% foiz shokida ham qarzni qoplaydi ✓', warn: false }
  };

  const sDscrBar = document.getElementById('stressDscrBar');
  const sDscrVal = document.getElementById('stressDscrVal');
  const sDebtBar = document.getElementById('stressDebtBar');
  const sDebtVal = document.getElementById('stressDebtVal');
  const sStatus = document.getElementById('stressStatus');

  document.querySelectorAll('[data-stress]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-stress');
      const sc = stressScenarios[key];
      if (!sc) return;
      document.querySelectorAll('[data-stress]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (sDscrBar) sDscrBar.style.width = sc.dscrW;
      if (sDscrVal) sDscrVal.textContent = sc.dscr;
      if (sDebtBar) sDebtBar.style.width = sc.debtW;
      if (sDebtVal) sDebtVal.textContent = sc.debt;
      if (sStatus) {
        sStatus.textContent = sc.status;
        sStatus.classList.toggle('is-warn', sc.warn);
      }
    });
  });

  /* ---------- Audit Trail Accordion ---------- */
  document.querySelectorAll('[data-audit]').forEach((item) => {
    item.addEventListener('click', () => {
      document.querySelectorAll('[data-audit]').forEach((el) => el.classList.remove('is-open'));
      item.classList.add('is-open');
    });
  });

  /* ---------- Use Cases Tab Switcher + Jump Links ---------- */
  const activateTab = (tabKey) => {
    document.querySelectorAll('[data-uc]').forEach((tab) => {
      const active = tab.getAttribute('data-uc') === tabKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-uc-panel]').forEach((panel) => {
      const active = panel.getAttribute('data-uc-panel') === tabKey;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  };

  document.querySelectorAll('[data-uc]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activateTab(tab.getAttribute('data-uc'));
    });
  });

  document.querySelectorAll('[data-tab-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetTab = link.getAttribute('data-tab-jump');
      if (targetTab) activateTab(targetTab);
    });
  });

  /* ---------- LIVE DETERMINISTIC CFA CALCULATOR ---------- */
  const simAmount = document.getElementById('simAmount');
  const simRate = document.getElementById('simRate');
  const simTerm = document.getElementById('simTerm');
  const simShockRev = document.getElementById('simShockRev');
  const simShockRate = document.getElementById('simShockRate');

  const updateSliderFill = (input) => {
    if (!input) return;
    const min = Number(input.min);
    const max = Number(input.max);
    const val = Number(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    input.style.background = `linear-gradient(to right, #3A6EC0 0%, #3A6EC0 ${pct}%, #E2E8F0 ${pct}%, #E2E8F0 100%)`;
  };

  const annualPayment = (principal, annualRateDec, months) => {
    if (principal <= 0 || months <= 0) return 0;
    const r = annualRateDec / 12;
    if (r === 0) return (principal / months) * 12;
    const monthly = (principal * r) / (1 - Math.pow(1 + r, -months));
    return monthly * 12;
  };

  const maxPrincipalForAnnualCap = (annualCap, annualRateDec, months) => {
    if (annualCap <= 0 || months <= 0) return 0;
    const monthlyCap = annualCap / 12;
    const r = annualRateDec / 12;
    if (r === 0) return monthlyCap * months;
    return monthlyCap * (1 - Math.pow(1 + r, -months)) / r;
  };

  const runSimulator = () => {
    if (!simAmount || !simRate || !simTerm) return;

    updateSliderFill(simAmount);
    updateSliderFill(simRate);
    updateSliderFill(simTerm);

    const reqAmount = Number(simAmount.value);
    const baseRatePct = Number(simRate.value);
    const termMonths = Number(simTerm.value);
    const shockRev = simShockRev ? simShockRev.checked : false;
    const shockRate = simShockRate ? simShockRate.checked : false;

    const baseRevenue = 1700000;
    const baseVarCost = 980000;
    const baseFixedCost = 410000;
    const depreciation = 55000;
    const existingDebt = 140000;
    const existingAnnualDebtService = 46000;
    const workingCapital = 240000;
    const retainedEarnings = 340000;
    const equity = 540000;
    const totalAssets = 890000;
    const baseLiabilities = 350000;

    const revFactor = shockRev ? 0.80 : 1.0;
    const effectiveRate = (baseRatePct + (shockRate ? 3 : 0)) / 100;

    const revenue = baseRevenue * revFactor;
    const ebitda = revenue - (baseVarCost * revFactor) - baseFixedCost;
    const ebit = ebitda - depreciation;
    const incomeTax = Math.max(0, ebit * 0.15);

    const newAnnualDebtService = annualPayment(reqAmount, effectiveRate, termMonths);
    const totalAnnualDebtService = existingAnnualDebtService + newAnnualDebtService;
    const dscr = totalAnnualDebtService > 0 ? (ebitda - incomeTax) / totalAnnualDebtService : 0;

    const totalDebt = existingDebt + reqAmount;
    const debtToEbitda = ebitda > 0 ? totalDebt / ebitda : 9.99;

    const totalLiabilities = baseLiabilities + reqAmount;
    const x1 = workingCapital / totalAssets;
    const x2 = retainedEarnings / totalAssets;
    const x3 = ebit / totalAssets;
    const x4 = equity / totalLiabilities;
    const zScore = 3.25 + (6.56 * x1) + (3.26 * x2) + (6.72 * x3) + (1.05 * x4);

    let cfaPts = 0;
    if (dscr >= 1.5) cfaPts += 170;
    else if (dscr >= 1.25) cfaPts += 130;
    else if (dscr >= 1.0) cfaPts += 75;
    else cfaPts += 20;

    if (debtToEbitda <= 2.0) cfaPts += 130;
    else if (debtToEbitda <= 2.5) cfaPts += 110;
    else if (debtToEbitda <= 3.5) cfaPts += 75;
    else cfaPts += 25;

    const ebitdaMargin = revenue > 0 ? ebitda / revenue : 0;
    cfaPts += ebitdaMargin >= 0.16 ? 100 : ebitdaMargin >= 0.11 ? 75 : 40;
    cfaPts = Math.min(400, Math.round(cfaPts));

    const ebitdaA = (baseRevenue * 0.8) - (baseVarCost * 0.8) - baseFixedCost;
    const taxA = Math.max(0, (ebitdaA - depreciation) * 0.15);
    const dsBase = existingAnnualDebtService + annualPayment(reqAmount, baseRatePct / 100, termMonths);
    const dscrStressA = dsBase > 0 ? (ebitdaA - taxA) / dsBase : 0;

    const dsStressB = existingAnnualDebtService + annualPayment(reqAmount, (baseRatePct + 3) / 100, termMonths);
    const taxBase = Math.max(0, (baseRevenue - baseVarCost - baseFixedCost - depreciation) * 0.15);
    const dscrStressB = dsStressB > 0 ? ((baseRevenue - baseVarCost - baseFixedCost) - taxBase) / dsStressB : 0;

    let stressPts = 0;
    if (dscrStressA >= 1.1 && dscrStressB >= 1.1) stressPts = 235;
    else if (dscrStressA >= 1.0 && dscrStressB >= 1.05) stressPts = 175;
    else if (dscrStressB >= 1.0) stressPts = 115;
    else stressPts = 45;

    let zPts = 45;
    if (zScore > 5.85) zPts = 185;
    else if (zScore >= 4.15) zPts = 135;

    const altPts = 115;
    const totalScore = Math.min(1000, cfaPts + stressPts + zPts + altPts);

    let grade = 'CCC';
    let decision = 'Rad etish + Yaxshilash rejasi';
    let decisionClass = 'is-red';
    if (totalScore >= 800) {
      grade = 'AA';
      decision = 'Avtomatik tasdiqlash tavsiyasi';
      decisionClass = '';
    } else if (totalScore >= 650) {
      grade = totalScore >= 730 ? 'A−' : 'BBB';
      decision = 'Tasdiqlash (Standart shartlar)';
      decisionClass = '';
    } else if (totalScore >= 500) {
      grade = 'BB';
      decision = 'Qo‘lda ko‘rib chiqish';
      decisionClass = 'is-warn';
    }

    const cashAvailForDebt = Math.max(0, (ebitda - incomeTax) / 1.25 - existingAnnualDebtService);
    const limitByDscr = maxPrincipalForAnnualCap(cashAvailForDebt, effectiveRate, termMonths);
    const limitByLeverage = Math.max(0, (ebitda * 3.5) - existingDebt);
    const maxSafeLimit = Math.max(0, Math.round(Math.min(limitByDscr, limitByLeverage) / 5000) * 5000);

    const fmtUsd = (n) => '$' + Math.round(n).toLocaleString('en-US');
    document.getElementById('simAmountVal').textContent = fmtUsd(reqAmount);
    document.getElementById('simRateVal').textContent = `${baseRatePct}%`;
    document.getElementById('simTermVal').textContent = `${termMonths} oy`;

    document.getElementById('simTotalScore').textContent = String(totalScore);
    document.getElementById('simGradePill').textContent = grade;
    const decEl = document.getElementById('simDecisionText');
    decEl.textContent = decision;
    decEl.className = decisionClass;

    document.getElementById('simDscr').textContent = `${dscr.toFixed(2)}x`;
    document.getElementById('simDscrHint').textContent = dscr >= 1.5 ? 'Ideal (≥ 1.50x)' : dscr >= 1.25 ? 'Qabul qilinadi (≥ 1.25x)' : 'Xavfli (< 1.25x)';
    document.getElementById('simDebtEbitda').textContent = `${debtToEbitda.toFixed(2)}x`;
    document.getElementById('simZScore').textContent = zScore.toFixed(2);
    document.getElementById('simZHint').textContent = zScore > 5.85 ? 'Xavfsiz (> 5.85)' : zScore >= 4.15 ? 'Kulrang zona' : 'Yuqori xavf';
    document.getElementById('simMaxLimit').textContent = fmtUsd(maxSafeLimit);

    document.getElementById('valCfa').textContent = String(cfaPts);
    document.getElementById('barCfa').style.width = `${(cfaPts / 400) * 100}%`;
    document.getElementById('valStress').textContent = String(stressPts);
    document.getElementById('barStress').style.width = `${(stressPts / 250) * 100}%`;
    document.getElementById('valZ').textContent = String(zPts);
    document.getElementById('barZ').style.width = `${(zPts / 200) * 100}%`;
    document.getElementById('valAlt').textContent = String(altPts);
    document.getElementById('barAlt').style.width = `${(altPts / 150) * 100}%`;
  };

  [simAmount, simRate, simTerm, simShockRev, simShockRate].forEach((el) => {
    if (el) el.addEventListener('input', runSimulator);
    if (el) el.addEventListener('change', runSimulator);
  });
  runSimulator();

  /* ---------- Demo Modal & Article Reader Modal ---------- */
  const demoModal = document.getElementById('demoModal');
  const articleModal = document.getElementById('articleModal');
  const demoForm = document.getElementById('demoForm');
  const demoSuccess = document.getElementById('demoSuccess');
  const demoError = document.getElementById('demoError');

  const closeModals = () => {
    if (demoModal) demoModal.hidden = true;
    if (articleModal) articleModal.hidden = true;
    document.body.style.overflow = '';
  };

  const openDemoModal = () => {
    closeModals();
    if (!demoModal) return;
    if (demoForm) demoForm.hidden = false;
    if (demoSuccess) demoSuccess.hidden = true;
    if (demoError) demoError.hidden = true;
    demoModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  document.querySelectorAll('[data-open-demo]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDemoModal();
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeModals);
  });

  [demoModal, articleModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllMenus();
      closeModals();
    }
  });

  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('leadName').value.trim();
      const org = document.getElementById('leadOrg').value.trim();
      const contact = document.getElementById('leadContact').value.trim();

      if (!name || !org || !contact) {
        if (demoError) demoError.hidden = false;
        return;
      }

      if (demoError) demoError.hidden = true;
      demoForm.hidden = true;
      if (demoSuccess) {
        const msg = document.getElementById('demoSuccessMsg');
        if (msg) {
          msg.textContent = `Rahmat, ${name}! (${contact}) bo‘yicha so‘rovingiz qabul qilindi. 1 ish kuni ichida bog‘lanamiz.`;
        }
        demoSuccess.hidden = false;
      }
      demoForm.reset();
    });
  }

  /* ---------- Article Reader Modal Content ---------- */
  const articles = {
    pq282: {
      cat: 'REGULYATSIYA · PQ–282',
      title: '2027-yil 1-yanvar: PIE va bizneslar qanday hisobotga o‘tadi?',
      body: `<p>O‘zbekiston Respublikasi Prezidentining <strong>2025-yil 15-sentabrdagi PQ–282-son qarori</strong> asosida Jamoat ahamiyatiga ega tashkilotlar (PIE) elektron reyestri joriy etildi.</p>
             <p><strong>2027-yil 1-yanvardan</strong> boshlab PIE tashkilotlar to‘g‘ridan-to‘g‘ri <strong>MHXS (IFRS)</strong> ga, qolgan bizneslar esa eski BHMS o‘rniga xalqaro talablarga mos yangi <strong>MHMS</strong> ga o‘tadi.</p>
             <p>FinBridge AI 1C dagi 21-sonli BHMS schyotlarini avtomatik mapping qilib, auditorlar va bizneslarning vaqtini haftalardan 10 daqiqagacha qisqartiradi.</p>`
    },
    hybrid: {
      cat: 'ARXITEKTURA · XAVFSIZLIK',
      title: 'Nega AI moliyada raqamlarni taxmin qilmasligi kerak?',
      body: `<p>Buxgalteriya faylini oddiy chat-botga yuklab balans yoki kredit koeffitsiyentlarini hisoblatish bank amaliyotida katta xavf tug‘diradi.</p>
             <p>FinBridge AI da barcha raqamlar, balans tengligi (±0.1%), DSCR, Altman Z''-Score va kredit limiti <strong>100% aniq matematik formulalar</strong> orqali hisoblanadi.</p>
             <p>Sun’iy intellekt esa faqat noma’lum schyot bo‘yicha taklif berish va tayyor raqamlar asosida tushunarli Credit Memo yozish uchun xizmat qiladi.</p>`
    },
    altman: {
      cat: 'CFA SKORING · KREDIT RISK',
      title: 'Xususiy kompaniyalarda defolt xavfini aniq o‘lchash',
      body: `<p>Birjaga chiqmagan xususiy kompaniyalarni baholash uchun rivojlanayotgan bozorlarga moslashtirilgan <strong>Altman Z''-Score</strong> formulasidan foydalaniladi.</p>
             <p>Bundan tashqari, har bir ariza ikki xil stress-testdan o‘tkaziladi: <strong>Tushum −20%</strong> tushishi va <strong>Foiz stavkasi +3%</strong> oshishi. Ikkala holatda ham DSCR ≥ 1.10x saqlansa, kredit xavfsiz hisoblanadi.</p>`
    }
  };

  document.querySelectorAll('[data-article]').forEach((card) => {
    const openArticle = () => {
      const key = card.getAttribute('data-article');
      const data = articles[key];
      if (!data || !articleModal) return;
      document.getElementById('articleModalCat').textContent = data.cat;
      document.getElementById('articleModalTitle').textContent = data.title;
      document.getElementById('articleModalBody').innerHTML = data.body;
      articleModal.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    card.addEventListener('click', openArticle);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openArticle();
      }
    });
  });
})();
