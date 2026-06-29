# Heroes of the Quadro Revolution — Activation Prototype

Internal "Which hero are you?" personality test for the Quadro launch campaign
(Servier Hrvatska). Single-page React app: cinematic hero rotation, a 12-question
quiz, a force-profile radar chart, and a downloadable shareable team card.

Built around the locked visual identity:

| Force      | Team   | Color     |
|------------|--------|-----------|
| Science    | Quanta | `#E80A0A` |
| Technology | Byte   | `#0F2EEC` |
| Emotion    | Aura   | `#F3B00E` |
| Change     | Flux   | `#FFF2E5` |

Base: near-black `#050507`, capsule-shape signature, cinematic glow.

---

## Pokretanje / Running

```bash
npm install
npm run dev      # otvara http://localhost:5173
```

Za produkcijski build:

```bash
npm run build    # output u /dist
npm run preview  # lokalni preview build-a
```

Zahteva Node.js 18+.

---

## Otvaranje u VS Code

```bash
code quadro-heroes
```

Glavni fajl je `src/QuadroHeroesActivation.jsx` — sve je u njemu (komponente,
podaci, stilovi, canvas share-card).

---

## Napomene za produkciju (PRODUCTION NOTES)

- **Avatari** su trenutno SVG/CSS placeholderi koji hvataju energiju svakog tima.
  U produkciji zameni `<Avatar>` sloj pravim artwork-om iz deck-a (`<img>`).
- **Fontovi**: deck koristi *Draine Monten* (display) + *Einer Grotesk* (body) —
  oba licencirana. Ovde su aproksimirani sistemskim stackom. Dodaj `@font-face`
  sa licenciranim woff2 fajlovima.
- **Share card** se renderuje na `<canvas>` i skida se odmah — bez servera.

> ⚠️ Ovo je rekonstrukcija iz našeg chata. Logika kviza, identitet i tok su
> verni originalu; tačan tekst pojedinih pitanja i nekih stilova je
> rekonstruisan da bude konzistentan i funkcionalan, pa ih slobodno doteraj.
