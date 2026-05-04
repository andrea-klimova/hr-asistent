// HR Asistent — sdílený JS

// ===== Storage helpers =====
const Storage = {
  getApiKey: () => localStorage.getItem('hr-api-key') || '',
  setApiKey: (key) => localStorage.setItem('hr-api-key', key),
  getModel: () => localStorage.getItem('hr-model') || 'meta-llama/llama-3.3-70b-instruct:free',
  setModel: (m) => localStorage.setItem('hr-model', m),
  getPrompt: (key) => localStorage.getItem('hr-prompt-' + key) || '',
  setPrompt: (key, val) => localStorage.setItem('hr-prompt-' + key, val),
  getFAQ: () => {
    const stored = localStorage.getItem('hr-faq');
    if (stored) try { return JSON.parse(stored); } catch {}
    return defaultFAQ();
  },
  setFAQ: (data) => localStorage.setItem('hr-faq', JSON.stringify(data)),
  getOnboarding: (id) => {
    const all = JSON.parse(localStorage.getItem('hr-onboardings') || '{}');
    return all[id];
  },
  saveOnboarding: (id, data) => {
    const all = JSON.parse(localStorage.getItem('hr-onboardings') || '{}');
    all[id] = data;
    localStorage.setItem('hr-onboardings', JSON.stringify(all));
  },
  getWelcomeKit: (id) => {
    const all = JSON.parse(localStorage.getItem('hr-welcomekits') || '{}');
    return all[id];
  },
  saveWelcomeKit: (id, data) => {
    const all = JSON.parse(localStorage.getItem('hr-welcomekits') || '{}');
    all[id] = data;
    localStorage.setItem('hr-welcomekits', JSON.stringify(all));
  },
};

// ===== Default FAQ =====
function defaultFAQ() {
  return [
    {
      q: "Jak si vzít dovolenou?",
      a: "Žádost o dovolenou podejte minimálně 14 dní předem prostřednictvím interního HR systému. Schválit ji musí váš přímý nadřízený. V případě plánovaných dlouhodobých dovolených (více než 5 dní v kuse) doporučujeme oznámit plán s předstihem 30 dní."
    },
    {
      q: "Kdy dostávám mzdu?",
      a: "Mzda je vyplácena 15. den následujícího měsíce. Pokud 15. den vychází na víkend nebo státní svátek, výplata proběhne v nejbližší předchozí pracovní den. Výplatní pásku najdete v interním HR portálu."
    },
    {
      q: "Co dělat, když jsem nemocná?",
      a: "Co nejdříve telefonicky nebo e-mailem informujte svého nadřízeného a HR oddělení. Lékařské potvrzení (eNeschopenku) odešle lékař přímo do systému. Při návratu do práce není třeba dodávat papírovou kopii."
    },
    {
      q: "Jak požádat o flexibilní pracovní dobu?",
      a: "Žádost o flexibilní pracovní dobu nebo home office adresujte svému přímému nadřízenému a HR oddělení. Žádost by měla obsahovat odůvodnění a navrhované řešení (rozvržení hodin, počet dní home office). Vyřízení trvá obvykle 14 dní."
    },
    {
      q: "Jaké mám benefity?",
      a: "Mezi benefity patří: 5 týdnů dovolené, sick days (3 dny ročně), stravenkový paušál, příspěvek na penzijní/životní pojištění, Multisport karta, vzdělávací rozpočet, flexibilní pracovní doba a možnost home office. Přesné podmínky najdete v interním portálu v sekci Benefity."
    },
    {
      q: "Jak se přihlásit na školení?",
      a: "Seznam dostupných školení a kurzů najdete v interním vzdělávacím portálu. Pro přihlášení potřebujete schválení od vašeho manažera. Pokud máte zájem o externí školení, podejte žádost přes HR oddělení nejméně 30 dní předem."
    },
    {
      q: "Co dělat, když mám problém v kolektivu?",
      a: "Pokud máte konflikt nebo nepříjemnou situaci v týmu, můžete se obrátit na svého nadřízeného, HR oddělení nebo využít anonymní whistleblowing kanál na intranetu. Vše je řešeno důvěrně. V případě závažných situací doporučujeme přímý kontakt s HR Business Partnerem."
    },
    {
      q: "Kdo je můj HR Business Partner?",
      a: "Každý tým má přiděleného HR Business Partnera. Jeho kontakt najdete v interním HR portálu v sekci 'Můj HR'. Můžete ho kontaktovat ohledně kariérního rozvoje, změny pozice, mediace konfliktů nebo dalších personálních otázek."
    }
  ];
}

// ===== Default prompty =====
const defaultPrompts = {
  inzerat: `Jsi profesionální HR copywriter. Napiš atraktivní, inkluzivní a srozumitelný pracovní inzerát v češtině na základě těchto vstupů:

Pozice: {pozice}
Oddělení: {oddeleni}
Typ úvazku: {uvazek}
Lokalita: {lokalita}
Plat: {plat}
Klíčové úkoly: {ukoly}
Požadavky: {pozadavky}
Benefity: {benefity}

Strukturu inzerátu:
1. Přitažlivý nadpis (1 věta)
2. Krátký úvod o pozici (2-3 věty)
3. Co budeš dělat (4-6 odrážek)
4. Co od tebe očekáváme (3-5 odrážek)
5. Co ti nabízíme (4-6 odrážek)
6. Závěrečné CTA (výzva k akci)

Tón: lidský, autentický, bez korporátního žargonu. Tykání. Bez gendrově exkluzivních formulací.`,

  popisPozice: `Jsi HR specialista. Vytvoř detailní popis pozice (job description) v češtině pro interní HR systém na základě:

Pozice: {pozice}
Oddělení: {oddeleni}
Nadřízený: {nadrizeny}
Typ úvazku: {uvazek}
Klíčové úkoly: {ukoly}
Požadavky: {pozadavky}

Strukturu:
1. Název pozice + kód (pokud existuje)
2. Hlavní účel pozice (2-3 věty)
3. Klíčové odpovědnosti (5-8 bodů)
4. Pravomoci a kompetence
5. Požadované vzdělání a zkušenosti
6. Klíčové dovednosti (hard + soft skills)
7. KPI / měřítka úspěchu
8. Reportovací linka

Formální tón, srozumitelný jazyk.`,

  welcomeEmail: `Jsi HR specialista. Napiš srdečný a profesionální welcome e-mail v češtině pro nového kolegu:

Jméno: {jmeno}
Pozice: {pozice}
Datum nástupu: {datum}
Manažer: {manazer}
Buddy: {buddy}
Speciální poznámky: {poznamky}

Email by měl obsahovat:
1. Srdečné přivítání
2. Co očekávat první den (kde se ohlásit, v kolik, oblečení)
3. Kdo bude průvodcem
4. Krátká zmínka o kultuře/hodnotách firmy
5. Praktické info (parkování, oběd, ...)
6. Kontakt na HR pro případné otázky

Tón: vřelý, lidský, autentický. Tykání.`,

  oznameni: `Jsi HR specialista pro interní komunikaci. Napiš krátké interní oznámení v češtině:

Typ události: {typ}
Jméno: {jmeno}
Pozice/oddělení: {pozice}
Datum: {datum}
Detaily: {detaily}

Oznámení musí být:
- Srdečné a osobní (ne korporátní)
- Krátké (max 100 slov)
- Vhodné pro Slack/intranet/email
- S výzvou ke gratulaci/přivítání/rozloučení

Tón: lidský, přátelský.`,

  onboarding: `Jsi HR specialista na onboarding. Vytvoř detailní 90denní adaptační plán v češtině pro nového zaměstnance.

Jméno: {jmeno}
Pozice: {pozice}
Oddělení: {oddeleni}
Manažer: {manazer}
Buddy: {buddy}
Datum nástupu: {datum}
Speciální cíle: {cile}

Strukturu odpovědi (přesně tento formát):

## 📅 První den
- bod 1
- bod 2
- ...

## 📅 První týden
- bod 1
- ...

## 📅 První měsíc
- bod 1
- ...

## 📅 90 dní (3 měsíce)
- bod 1
- ...

V každé fázi 4-6 konkrétních úkolů/aktivit. Zaměř se na: seznámení s týmem, pochopení procesů, první projekty, zpětnou vazbu, kulturní integraci, vzdělávání.`,

  checklist: `Jsi HR specialista. Vytvoř praktický checklist úkolů v češtině pro nového zaměstnance na první týden.

Pozice: {pozice}
Oddělení: {oddeleni}

Vytvoř seznam 12-15 konkrétních úkolů. Každý úkol na samostatný řádek, začni "- ".

Příklady úkolů: nastavit firemní e-mail, projít BOZP školení, seznámit se s týmem, přečíst onboarding dokumentaci, ...

Buď konkrétní a praktický.`,
};

function getPrompt(key) {
  return Storage.getPrompt(key) || defaultPrompts[key] || '';
}

// ===== AI volání =====
async function callAI(systemPrompt, userPrompt) {
  const apiKey = Storage.getApiKey();
  if (!apiKey) {
    throw new Error('Chybí OpenRouter API klíč. Nastav ho v Nastavení.');
  }

  const model = Storage.getModel();

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': window.location.origin,
      'X-Title': 'HR Asistent',
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`AI chyba (${response.status}): ${err.slice(0, 200)}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}

// Doplnění proměnných do promptu: {jmeno} -> hodnota
function fillPrompt(template, values) {
  let out = template;
  for (const key in values) {
    const re = new RegExp('\\{' + key + '\\}', 'g');
    out = out.replace(re, values[key] || '(neuvedeno)');
  }
  return out;
}

// ===== UI helpers =====
function toast(message, type = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 300);
  }, 2500);
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    toast('Zkopírováno do schránky', 'success');
  }).catch(() => {
    toast('Kopírování selhalo', 'danger');
  });
}

function downloadText(text, filename) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ===== Šablona hlavičky a patičky =====
function renderHeader(activePage = '') {
  const links = [
    { href: 'index.html', label: 'Domů', key: 'home' },
    { href: 'generator.html', label: 'Generátor textů', key: 'generator' },
    { href: 'onboarding.html', label: 'Onboarding', key: 'onboarding' },
    { href: 'welcome-kit.html', label: 'Welcome Kit', key: 'welcome' },
    { href: 'faq.html', label: 'FAQ', key: 'faq' },
    { href: 'nastaveni.html', label: '⚙️ Nastavení', key: 'settings' },
  ];
  return `
    <header class="header">
      <div class="header-inner">
        <a href="index.html" class="logo">
          <span>🤝</span> HR Asistent
        </a>
        <nav class="nav">
          ${links.map(l => `<a href="${l.href}" class="${l.key === activePage ? 'active' : ''}">${l.label}</a>`).join('')}
        </nav>
      </div>
    </header>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <p>HR Asistent — pilotní projekt Andrey Klímové · ${new Date().getFullYear()}</p>
      <p style="margin-top: 0.5rem; font-size: 0.85rem;">Vytvořeno jako case study pro přechod z marketingu do HR</p>
    </footer>
  `;
}

// Inicializace na každé stránce
document.addEventListener('DOMContentLoaded', () => {
  const headerSlot = document.getElementById('header');
  if (headerSlot) headerSlot.innerHTML = renderHeader(headerSlot.dataset.page || '');
  const footerSlot = document.getElementById('footer');
  if (footerSlot) footerSlot.innerHTML = renderFooter();
});
