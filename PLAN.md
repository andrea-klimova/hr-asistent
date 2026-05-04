# 🤝 HR Asistent — Plán projektu

**Datum vzniku:** květen 2026
**Stav:** 🟢 Pilotní verze hotová
**Účel:** Case study pro přechod z marketingu do HR (přidat odkaz do CV)

---

## Co aplikace dělá

HR Asistent je webová aplikace, která pomáhá HR specialistům i zaměstnancům s každodenními úkoly. Spojuje **AI generování textů**, **správu onboardingu** a **interní informace** na jednom místě.

---

## Cílová skupina

### 1. HR specialisté
Vytvářejí inzeráty, onboarding plány, welcome kity, oznámení.

### 2. Noví zaměstnanci
Dostávají sdílené odkazy na svůj welcome kit a onboarding plán.

### 3. Stávající zaměstnanci
Hledají odpovědi v FAQ na otázky typu "Jak si vzít dovolenou?".

---

## Moduly aplikace

### 📝 Modul 1: Generátor textů
- **Pracovní inzerát** (atraktivní, inkluzivní, bez korporátního žargonu)
- **Popis pozice** (job description s úkoly, nároky, benefity)
- **Welcome e-mail** pro nového kolegu
- **Interní oznámení** (nástup, povýšení, narození dítěte, rozloučení, výročí)

### 🎯 Modul 2: Onboarding Builder
- Personalizovaný **90denní plán adaptace** (1. den / 1. týden / 1. měsíc / 3. měsíce)
- **Checklist úkolů** pro nového kolegu (zaškrtávání, ukládá se progress)
- **Sdílecí URL** — HR vytvoří, zaměstnanec dostane odkaz

### 🎁 Modul 3: Welcome Kit
- Vítací stránka pro nováčka v den nástupu
- Manažer + buddy + kontakty
- První den (kdy a kde se ohlásit)
- Praktické info (parkování, oběd, dress code)
- Užitečné odkazy (intranet, HR portál, Slack)
- HR kontakt na otázky

### 💡 Modul 4: FAQ pro zaměstnance
- Často kladené otázky (dovolená, mzda, nemoc, benefity, školení)
- Vyhledávání
- Editovatelné přes admin sekci

---

## Cílové parametry

- 🆓 **Zdarma** — žádné placené domény ani služby
- 🌍 **Veřejně dostupné** — URL, kterou lze poslat HR manažerovi
- ✏️ **Upravitelné** — vše v textových souborech, snadno měnit
- 📱 **Responzivní** — funguje na mobilu i desktopu
- 🇨🇿 **Česky** — primární jazyk

---

## Technický stack

| Co | Nástroj |
|---|---|
| Frontend | HTML + CSS + JavaScript (vanilla, žádný framework) |
| Styly | Custom CSS (žádné knihovny) |
| AI | OpenRouter API (GPT-4o mini výchozí) |
| Hosting | GitHub Pages (zdarma) |
| Úložiště dat | localStorage (v prohlížeči) |
| Verzování | Git + GitHub |

**Proč tento stack:**
- Žádné instalace ani build nástroje
- Stačí otevřít HTML soubor v prohlížeči
- Snadná údržba — vše v textových souborech
- Bezpečné — data zůstávají v prohlížeči uživatele

---

## Plán rozvoje (budoucí nápady)

### Krátkodobě (do 1 měsíce)
- [ ] Přidat modul **Generator pulse survey** (krátké dotazníky pro tým)
- [ ] **Recognition / poděkování** template pro Slack
- [ ] **Anglická verze** (pro mezinárodní firmy)

### Střednědobě (3-6 měsíců)
- [ ] **Backend** — uložit data centralizovaně (Supabase) místo localStorage
- [ ] **Notifikace** — připomínka novému kolegovi 1. týden, 1. měsíc
- [ ] **Šablonová knihovna** — uživatel může uložit oblíbené texty

### Dlouhodobě (>6 měsíců)
- [ ] **Multi-tenant** — víc firem, každá svůj prostor
- [ ] **Integrace** s HR systémy (Slack, Teams, e-mail)
- [ ] **Analytics** — kolikrát byl welcome kit otevřen, atd.

---

## Pro koho je to hlavně určeno

Jako **case study v životopise** Andrey Klímové při ucházení se o HR pozice. Demonstruje:

1. **Pochopení HR procesů** — Andrea ví, co HR potřebuje
2. **Marketingový vhled** — copywriting + UX
3. **Technická adaptabilita** — umí použít AI a Claude Code
4. **Iniciativa** — sama identifikovala problém a postavila řešení

---

## Změny a rozhodnutí

| Datum | Co se změnilo | Proč |
|---|---|---|
| 2026-05-04 | Vznik projektu | Case study pro CV |
| 2026-05-04 | 4 moduly: Generátor / Onboarding / Welcome Kit / FAQ | Generalistický rozsah pro víc HR rolí |
| 2026-05-04 | Vanilla JS místo Next.js | Jednoduchost, žádný build |
| 2026-05-04 | localStorage místo backendu | Pro pilot stačí, žádné náklady |

---

## Poznámky

- **API klíč** OpenRouter se ukládá pouze do localStorage uživatele — nikam se neposílá
- **Sdílené odkazy** (welcome kit, onboarding) fungují jen v rámci stejného prohlížeče (kvůli localStorage). Pro reálný produkt by bylo potřeba backend.
- Pro **CV/portfolio účely** je localStorage dostatečný — důkaz konceptu, ne produkce.
