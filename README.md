# Acte la Zi — evidența actelor familiei

Aplicație web instalabilă (PWA) pentru documentele cu termen de expirare din familie:
buletin/CI, permis, asigurare și ITP pentru mașină și remorcă, card de salariu și orice alt tip adăugat cu butonul **+**.

- butoane pătrate pentru fiecare tip de document, cu stare colorată (expirat / ≤ 3 zile / ≤ 10 zile / ≤ 30 zile / valabil);
- adăugare, modificare, ștergere și **reînnoire rapidă** (+6 luni, +1 an, +2, +5, +10 ani);
- membrii familiei, cu filtrare „al cui este”;
- 3 mementouri pe act, pornite/oprite separat: **cu 1 lună, cu 10 zile, cu 3 zile înainte**;
- export în calendarul telefonului (.ics), copie de siguranță (fișier JSON), funcționează și fără internet.

Datele se păstrează **doar pe dispozitivul** pe care se folosește aplicația (nu ajung pe GitHub și nici pe alt server).

---

## 1. Încărcarea pe GitHub (o singură dată)

1. Intră pe <https://github.com> și creează-ți un cont (sau autentifică-te).
2. Sus-dreapta apasă **+ → New repository**.
   - *Repository name*: `acte-la-zi`
   - alege **Public** (GitHub Pages gratuit funcționează doar cu depozite publice; datele familiei NU sunt în fișiere, deci nu se vede nimic personal)
   - apasă **Create repository**.
3. Pe pagina nouă apasă linkul **uploading an existing file**.
4. Dezarhivează `acte-la-zi.zip` pe calculator, deschide folderul `acte-la-zi` și **trage tot conținutul lui** (fișierele *și* folderul `icons`) în fereastra GitHub.
   Important: `index.html` trebuie să fie direct în depozit, nu într-un subfolder.
5. Jos apasă **Commit changes**.
6. Mergi la **Settings → Pages** (meniul din stânga).
   - *Source*: **Deploy from a branch**
   - *Branch*: **main** și **/ (root)** → **Save**.
7. După 1–2 minute, sus pe aceeași pagină apare adresa aplicației:
   `https://NUMELE-TAU-DE-UTILIZATOR.github.io/acte-la-zi/`
   Deschide-o ca să verifici că merge.

**Actualizări:** când primești fișiere noi, intră în depozit → **Add file → Upload files**, trage fișierele modificate și apasă **Commit changes**. Aplicația de pe telefon se actualizează singură la următoarea deschidere cu internet.

## 2. Publicarea pe site-ul INFOSTORIA (Google Sites)

1. Deschide site-ul în modul de editare (sites.google.com).
2. Pe pagina dorită: panoul din dreapta, fila **Inserare** (Insert) → **Buton**.
   - *Nume*: `Acte la Zi`
   - *Link*: adresa de la pasul 1.7 → **Inserează**.
3. (Opțional) **Inserare → Încorporează → După adresa URL** (Embed → By URL), lipește aceeași adresă și alege *Întreaga pagină* — se vede aplicația direct în pagină, ca previzualizare.
4. Apasă **Publică**.

> Instalarea pe telefon se face doar din **adresa directă** (butonul), nu din fereastra încorporată.

## 3. Instalarea pe telefon

**Android (Chrome)**
1. Deschide adresa aplicației în Chrome.
2. Apasă butonul **Instalează** din aplicație sau meniul **⋮ → Instalează aplicația** (sau „Adaugă pe ecranul de pornire”).
3. Deschide aplicația de pe ecranul telefonului → apasă **Pornește** la notificări → **Permite**.

**iPhone (Safari, iOS 16.4 sau mai nou)**
1. Deschide adresa în **Safari**.
2. Butonul **Partajează** (pătratul cu săgeată) → **Adaugă pe ecranul principal** → **Adaugă**.
3. Deschide aplicația de pe ecran → **Setări (rotița) → Pornește notificările**.

**Calculator (Chrome / Edge)**: în bara de adrese apare iconița de instalare (un monitor cu săgeată) sau butonul **Instalează** din aplicație.

## 4. Cum funcționează notificările

- La fiecare deschidere a aplicației se verifică termenele și apar notificările datorate (1 lună / 10 zile / 3 zile / expirat). Fiecare memento apare o singură dată.
- Pe Android, cu aplicația instalată, Chrome mai face uneori verificarea și în fundal, dar sistemul decide cât de des.
- **Pentru mementouri sigure, chiar dacă nu deschizi aplicația**, folosește calendarul:
  **Setări → Adaugă toate mementourile în calendar** (sau butonul **Calendar** de la un act) descarcă un fișier `.ics` cu evenimente în zilele de memento, la ora 9:00.
  - *iPhone*: apasă pe fișier → **Adaugă tot**.
  - *Android*: aplicația Google Calendar nu deschide fișiere `.ics` direct. Pe calculator intră pe <https://calendar.google.com> → **Setări → Import și export → Importă** și alege fișierul; mementourile apar apoi și pe telefon.
  - După o reînnoire, exportă din nou actul respectiv.

## 5. Mai mulți membri ai familiei, pe telefoane diferite

Fiecare telefon își ține propriile date. Pentru a le avea și pe alt telefon:
1. pe telefonul tău: **Setări → Trimite copia** (WhatsApp, e-mail) sau **Descarcă o copie**;
2. pe celălalt telefon: instalează aplicația → **Setări → Încarcă o copie** → alege fișierul → **Combină**.

Fă din când în când o copie de siguranță — dacă ștergi datele browserului sau schimbi telefonul, fără copie actele introduse se pierd.

## Fișiere

| Fișier | Rol |
|---|---|
| `index.html` | pagina aplicației |
| `style.css` | culori și aspect |
| `app.js` | funcționarea aplicației |
| `core.js` | calculul datelor, al mementourilor și al fișierului de calendar |
| `sw.js` | funcționare fără internet și notificări |
| `manifest.webmanifest` | numele, iconița și culorile pentru instalare |
| `icons/` | logo și iconițe |
