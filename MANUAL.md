# 📖 HR Asistent — Manuál

Návod, jak aplikaci používat, upravovat a spravovat.

---

## Co to je

**HR Asistent** je webová aplikace zdarma, která pomáhá HR specialistům i zaměstnancům s každodenními úkoly. Spojuje 4 nástroje na jednom místě:

1. 📝 **Generátor textů** (inzeráty, popisy pozic, welcome e-maily, oznámení)
2. 🎯 **Onboarding Builder** (90denní plán + checklist)
3. 🎁 **Welcome Kit** (vítací stránka pro nováčka)
4. 💡 **FAQ** (často kladené otázky pro zaměstnance)

---

## K čemu slouží

### Pro HR
- Ušetřit hodiny psaní inzerátů a oznámení
- Vytvořit profesionální onboarding plán za 2 minuty místo 2 hodin
- Sdílet welcome kit s nováčkem jedním odkazem
- Mít centralizované odpovědi na časté otázky

### Pro nového zaměstnance
- Dostat osobní vítací stránku se vším důležitým (manažer, buddy, první den)
- Mít vlastní 90denní plán adaptace s checklistem

### Pro stávajícího zaměstnance
- Rychle najít odpověď v FAQ (dovolená, mzda, benefity, nemoc...)

---

## Jak byla vytvořena

### Technický stack
| Část | Co | Proč |
|---|---|---|
| Frontend | HTML + CSS + vanilla JavaScript | Nejjednodušší možné, žádný build |
| AI | OpenRouter API (GPT-4o mini) | Levný, kvalitní, jeden klíč pro víc modelů |
| Hosting | GitHub Pages | Zdarma, automatický deploy z gitu |
| Úložiště | localStorage v prohlížeči | Bez backendu, bez nákladů |

### Architektura souborů
```
hr-asistent/
├── index.html         ← Hlavní stránka (rozcestník)
├── generator.html     ← Modul 1: Generátor textů
├── onboarding.html    ← Modul 2: Onboarding Builder
├── welcome-kit.html   ← Modul 3: Welcome Kit
├── faq.html           ← Modul 4: FAQ
├── nastaveni.html     ← Nastavení (API klíč, prompty)
├── styl.css           ← Všechny styly (jeden soubor)
├── app.js             ← Sdílená logika (AI volání, ukládání)
├── README.md          ← Stručný popis projektu
├── PLAN.md            ← Plán a cíle projektu
├── MANUAL.md          ← Tento soubor
└── POZNAMKY.md        ← Nápady a změny pro další iterace
```

---

## Jak to funguje

### 1. Uživatel otevře aplikaci
- Buď lokálně (`index.html`) nebo online (`https://andrea-klimova.github.io/hr-asistent/`)

### 2. Při prvním spuštění
- Aplikace ho přesměruje do **Nastavení**, kde vloží OpenRouter API klíč
- Klíč se uloží do `localStorage` (prohlížeč), nikam se neposílá

### 3. Generování textů
- Uživatel vyplní formulář (např. název pozice, oddělení, požadavky)
- App.js vezme **prompt z localStorage** (nebo výchozí), vyplní `{placeholders}` hodnotami z formuláře
- Pošle požadavek na OpenRouter API
- Vrátí text → zobrazí v output kartě s tlačítky **Kopírovat** a **Stáhnout**

### 4. Sdílení (onboarding, welcome kit)
- HR vyplní formulář → klikne **Uložit a získat odkaz**
- Aplikace vygeneruje unikátní `id` (např. `xk2m9p4`)
- Data uloží jako `hr-onboarding-xk2m9p4` do localStorage
- Vygeneruje odkaz: `welcome-kit.html?id=xk2m9p4`
- Odkaz zkopíruje do schránky → HR pošle nováčkovi

> ⚠️ **Pozor**: Sdílený odkaz funguje jen v rámci stejného prohlížeče (kvůli localStorage). Pro reálné sdílení mezi lidmi by byl potřeba backend (Supabase apod.).

---

## Jak ji používat

### Pro HR specialistu

#### Vytvořit pracovní inzerát
1. Otevři **Generátor textů → Inzerát**
2. Vyplň název pozice, oddělení, lokalitu, klíčové požadavky a benefity
3. Klikni **✨ Vygenerovat**
4. Zkopíruj nebo stáhni výsledek

#### Vytvořit onboarding plán pro nováčka
1. Otevři **Onboarding Builder**
2. Vyplň jméno, pozici, oddělení, manažera, datum nástupu
3. Klikni **✨ Vygenerovat plán**
4. AI vrátí 90denní plán + checklist
5. Klikni **🔗 Sdílet odkazem** → odkaz zkopírován do schránky

#### Vytvořit welcome kit
1. Otevři **Welcome Kit**
2. Vyplň údaje (jméno, manažer, buddy, první den, info, odkazy, HR kontakt)
3. Klikni **🔗 Uložit a získat odkaz**
4. Pošli odkaz nováčkovi

### Pro zaměstnance

#### Najít odpověď v FAQ
1. Otevři **FAQ**
2. Napiš do hledacího pole klíčové slovo (např. "dovolená")
3. Rozklikni otázku → zobrazí se odpověď

#### Dostat svůj welcome kit
1. Klikni na odkaz, který ti poslal HR (typu `?id=xxx`)
2. Stránka se otevře v "view módu" — vidíš vše osobně pro sebe

---

## Jak upravit nastavení

### Změnit AI prompt
Pokud chceš, aby AI generovala jinak (např. formálnější tón, kratší texty):

1. Jdi do **Nastavení → Editor AI promptů**
2. Vyber záložku (Inzerát, Welcome e-mail, atd.)
3. Uprav text promptu — použij `{nazev_pole}` pro vložení hodnoty z formuláře
4. **💾 Uložit prompt**
5. Pokud se ti úprava nelíbí: **🔄 Obnovit výchozí**

**Tip:** Příklad placeholderu — `{pozice}` se nahradí hodnotou z pole "Pozice" ve formuláři.

### Změnit AI model
1. **Nastavení → AI model**
2. Vyber:
   - **GPT-4o mini** — rychlý, levný (doporučeno)
   - **GPT-4o** — kvalitnější, dražší
   - **Claude 3.5 Sonnet** — vyvážený
   - **Claude 3 Haiku** — rychlý

### Upravit FAQ
1. Otevři **FAQ → ⚙️ Editovat FAQ (admin)**
2. Změň otázku/odpověď, přidej novou nebo odeber
3. Změny se ukládají automaticky

### Smazat vše a začít od nuly
**Nastavení → ⚠️ Smazat všechna data → 🗑️ Smazat vše**
- Smaže API klíč, prompty, FAQ, uložené onboarding plány a welcome kity

---

## Jak upravit kód aplikace

### Změnit barvy / vzhled
- Otevři `styl.css`
- Nahoře jsou **CSS proměnné**:
  ```css
  :root {
    --primary: #4F46E5;       /* hlavní fialová */
    --accent: #F97316;        /* oranžová akce */
    --bg: #FAFAFA;            /* pozadí */
    --text: #111827;          /* hlavní text */
    ...
  }
  ```
- Změň hex hodnotu → uloží se po refreshi

### Přidat novou stránku / modul
1. Zkopíruj např. `faq.html` jako šablonu
2. Pojmenuj nový soubor (např. `surveys.html`)
3. Uprav obsah a logiku
4. Přidej odkaz do `app.js` → `renderHeader()` (navigace v hlavičce)
5. Přidej kartu na `index.html` (cards-grid)

### Přidat nový typ generovaného textu
1. V `app.js` přidej nový default prompt do `defaultPrompts`:
   ```js
   const defaultPrompts = {
     ...
     muj_novy: `Tvůj prompt s {placeholdery}`,
   };
   ```
2. V `nastaveni.html` přidej záložku:
   ```html
   <button class="tab" data-prompt="muj_novy">Můj nový</button>
   ```
3. V `generator.html` přidej tab + formulář + tlačítko, které volá `callAI()`

---

## Pravidelná údržba

### Co aktualizovat
- **PLAN.md** — pokud se změní rozsah nebo cíle
- **POZNAMKY.md** — průběžně přidávej feedback a nápady
- **Default FAQ** v `app.js` — pokud se objeví nové časté otázky

### Co kontrolovat
- Funguje OpenRouter API? (jednou za měsíc test v **Nastavení → 🧪 Test připojení**)
- Mají odkazy na sdílené welcome kity stále smysl, nebo už jsou neaktuální?

---

## Co tahle aplikace **není**

- **Není to produkční HR systém** — je to **case study / demo**, ne náhrada za HRIS
- **Neukládá data centralizovaně** — vše je v prohlížeči konkrétního uživatele
- **Není GDPR-compliant** v reálném smyslu — pro pilot to stačí, pro firmu by bylo potřeba backend + procesy

---

## Kontakt

**Andrea Klímová**
📧 andrea.klimova86@gmail.com
🔗 [github.com/andrea-klimova/hr-asistent](https://github.com/andrea-klimova/hr-asistent)
