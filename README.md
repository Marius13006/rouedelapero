# RoueApero

Demo minimal pour "La Roue de l'Apéro" — Vite + React + TypeScript + Tailwind

Commandes:

```
npm install
npm run dev
npm run build
npm run preview
npm run test
```

Critères:
- Lancer la roue basique: /wheel/friends etc.
- Les défis personnalisés sont stockés dans localStorage sous la clé `customChallenges`.

Structure importante:
- `src/data/challenges.ts` : textes source
- `src/lib/challenges-utils.ts` : utilitaires (load/save/upsert/build)
- `src/components/Wheel.tsx` : composant roue
- `src/components/CustomEditor.tsx` : éditeur custom

Tests: vitest (voir `tests/`)
