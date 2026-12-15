# Palette de couleurs / Color Palette

**🇫🇷 Colorer un élément : classe Tailwind sémantique (`bg-primary`, `text-primary-text`, `border-control`), jamais une couleur brute (`bg-[#efc78a]`).** · **🇬🇧 Color an element: semantic Tailwind class (`bg-primary`, `text-primary-text`, `border-control`), never a raw colour (`bg-[#efc78a]`).**

> Source de vérité / source of truth: [`assets/css/main.css`](../../assets/css/main.css) (`@theme inline` tokens + `:root` / `:root[data-theme='night']` variables + `data-contrast='high'`). Usage en composants / in components: [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md). Logique de marque / brand logic: [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md).

Contrastes calculés avec la formule WCAG 2.x sur les valeurs de `main.css` (rgba composé sur la surface). Ils ne sont pas relevés sur le rendu : à refaire après tout changement de token. / Contrast ratios computed with the WCAG 2.x formula from the `main.css` values (rgba composited on its surface). They are not measured on the rendered page: recompute after any token change.

---

## 🇫🇷 Français

### Les 5 règles

1. **Toujours passer par les tokens** : couleur → token sémantique → classe Tailwind. Jamais de couleur codée en dur dans un composant.
2. **Une couleur de fond n'est jamais du texte** : pour écrire en couleur de marque, utiliser la variante `-text` (sur fond clair) ou `-on-panel` (sur fond sombre). Ces variantes passent 4.5:1.
3. **Texte sur fond coloré = le token `on-*`** : `on-primary` (encre) sur or, `on-selected` (crème en jour, encre en nuit) sur l'état sélectionné. Jamais de texte blanc pur.
4. **Contours et états qui portent du sens = 3:1 minimum** : `control` pour les contours de contrôles, `selected` pour l'état sélectionné, `ring` (= `focus`) pour le focus. Les filets décoratifs restent sur `line`.
5. **Menthe et terracotta sont des accents, pas du texte** : ils décorent ou remplissent. Sur fond clair, ils ne passent pas 3:1 (voir [Couleurs décoratives](#couleurs-qui-ne-servent-que-de-décor)). Pour du texte, utiliser leur variante.

### Palette de charte

| Rôle | Nom | Token Tailwind → CSS | Jour | Nuit | Usage |
| --- | --- | --- | --- | --- | --- |
| Principale | Or pâle | `primary` → `--gold` | `#efc78a` | `#efc78a` | Boutons pleins, états actifs (texte encre dessus) |
| Accent (décor) | Menthe | `accent` → `--accent`, `mint` → `--mint` | `#4fb39c` | `#4fb39c` | Points, filets, marqueurs décoratifs |
| Accent chaleureux | Terracotta | `highlight` → `--highlight` | `#e08a5c` | `#e08a5c` | Emphase rare, décor |
| Arrière-plan | Papier | `background` → `--bg` | `#f3f4f0` | `#152833` | Fond de page |
| Texte | Encre bleutée | `foreground` → `--ink` | `#1d3540` | `#f3f4f0` | Texte principal |

Le token `secondary` n'est pas une couleur de charte : il pointe sur `--card` (surface).

### Variantes de texte

Une couleur de charte n'écrit pas directement sur un fond : on passe par sa variante.

| Token | Jour (sur `--bg` `#f3f4f0`) | Nuit (sur `--bg` `#152833`) | Usage |
| --- | --- | --- | --- |
| `--primary-text` | `#866321` (4.98:1) | `#efc78a` (9.55:1) | Titres et liens d'accent |
| `--accent-text` | `#257565` (4.99:1) | `#6fc7b1` (7.58:1) | Texte d'accent menthe |
| `--label-1` | `#7d5f25` (5.38:1) | `#c99a4a` (5.93:1) | Libellé de catégorie 1 |
| `--label-2` | `#2f6f85` (5.09:1) | `#5fa9c4` (5.75:1) | Libellé de catégorie 2 |
| `--label-3` | `#257565` (4.99:1) | `#3fa98c` (5.25:1) | Libellé de catégorie 3 |

Sur les panneaux sombres (`--panel`, `--panel-2`), on utilise les variantes `-on-panel` :

| Token | Jour (sur `--panel` `#24414f`) | Nuit (sur `--panel` `#10202a`) | Usage |
| --- | --- | --- | --- |
| `--on-panel` | `#f3f4f0` (9.78:1) | `#f3f4f0` (15.06:1) | Texte sur panneau |
| `--accent-on-panel` | `#6fc7b1` (5.39:1) | `#6fc7b1` (8.30:1) | Accent menthe sur panneau |
| `--highlight-on-panel` | `#f0a277` (5.22:1) | `#f0a277` (8.03:1) | Emphase sur panneau |

### Fonds

| Nom | Token | Jour | Nuit | Usage |
| --- | --- | --- | --- | --- |
| Fond de page | `--bg` → `--color-background` | `#f3f4f0` | `#152833` | Fond de page |
| Texte | `--ink` → `--color-foreground` | `#1d3540` | `#f3f4f0` | Texte principal |
| Carte | `--card` → `--color-card`, `--color-muted`, `--color-secondary` | `#fbfcfa` | `#1e3945` | Cartes, modale |
| Panneau | `--panel` → `--color-panel` | `#24414f` | `#10202a` | Blocs sombres (terminal du hero, bannières) |
| Panneau 2 | `--panel-2` → `--color-panel-2` | `#16303c` | `#0d1b23` | Variante plus sombre (barres, onglets) |
| Rayures | `--stripe` → `--color-stripe` | `rgba(29,53,64,.09)` | `rgba(243,244,240,.07)` | Texture décorative très légère |

### Texte atténué

| Nom | Token | Jour | Nuit | Contraste (jour / nuit, sur `--bg`) |
| --- | --- | --- | --- | --- |
| Texte secondaire | `--sub` → `--color-muted-foreground` | `rgba(29,53,64,.70)` | `rgba(243,244,240,.62)` | 4.79:1 / 6.16:1 |
| Texte discret | `--subtle` → `--color-subtle` | `rgba(29,53,64,.72)` | `rgba(243,244,240,.66)` | 5.08:1 / 6.78:1 |

### Contours, focus et état sélectionné

| Nom | Token | Jour | Nuit | Contraste (jour / nuit, sur `--bg`) |
| --- | --- | --- | --- | --- |
| Filet décoratif | `--line` → `--color-border`, `--color-input` | `rgba(29,53,64,.16)` | `rgba(243,244,240,.16)` | Non concerné (décoratif) |
| Contour de contrôle | `--control` → `--color-control` | `rgba(29,53,64,.55)` | `rgba(243,244,240,.55)` | 3.19:1 / 5.17:1 |
| Focus | `--focus` → `--color-ring` | `#1d3540` | `#efc78a` | 11.62:1 / 9.55:1 |
| Sélectionné | `--selected` → `--color-selected` | `#1d3540` | `#efc78a` | 11.62:1 / 9.55:1 |
| Texte sur sélectionné | `--on-selected` → `--color-on-selected` | `#f3f4f0` | `#152833` | 11.62:1 / 9.55:1 |

En contraste renforcé (`data-contrast='high'`), `--sub` et `--subtle` passent à 90 % d'opacité, `--line` à 55 %, et `--stripe` monte à 18 % (jour) ou 20 % (nuit).

### Boutons pleins

- **Texte** : l'encre (`on-primary`) sur or passe largement : 8.07:1 en jour, 9.55:1 en nuit.
- **Forme du bouton** : en jour, le fond or ne fait que **1.44:1** contre le papier, et son contour (`--primary-edge`) est transparent. Le bouton se reconnaît à son texte et à sa place, mais sa forme seule n'atteint pas 3:1 (critère WCAG 1.4.11). À corriger si la forme doit porter l'information : par exemple un contour `--control` en jour.
- **Nuit** : l'or ressort franchement sur le fond (9.55:1), pas de contour nécessaire.
- Les contours `--primary-edge` et `--secondary-edge` sont transparents en jour, et crème à 55 % en nuit.

### Couleurs qui ne servent que de décor

La menthe (`--accent`) sur papier clair (2.30:1) et le terracotta (`--highlight`, 2.39:1) sont réservés aux éléments décoratifs : points, losanges, barres. Ils ne portent aucune information seuls. Quand une information doit être visible sur le fond clair, on utilise `--accent-text` ou `--selected`.

### Couleurs de l'interface

| Nom | Token | HEX | Usage |
| --- | --- | --- | --- |
| Destructif | `--color-destructive` (codé en dur dans `@theme`) | `#a8473d` | Erreurs, suppression, actions irréversibles |

Succès et info n'ont pas de token dédié.

### Variables CSS (source)

Extrait de [`assets/css/main.css`](../../assets/css/main.css) — le fichier est la référence, pas ce document.

```css
:root {
  --bg: #f3f4f0;
  --ink: #1d3540;
  --gold: #efc78a;
  --on-primary: #1d3540;
  --on-panel: #f3f4f0;
  --accent: #4fb39c;
  --mint: #4fb39c;
  --highlight: #e08a5c;
  --accent-text: #257565;
  --primary-text: #866321;
  --accent-on-panel: #6fc7b1;
  --highlight-on-panel: #f0a277;
  --label-1: #7d5f25;
  --label-2: #2f6f85;
  --label-3: #257565;
  --focus: #1d3540;
  --control: rgba(29, 53, 64, 0.55);
  --selected: #1d3540;
  --on-selected: #f3f4f0;
  --on-accent: #1d3540;
  --primary-edge: transparent;
  --secondary-edge: transparent;
  --sub: rgba(29, 53, 64, 0.7);
  --subtle: rgba(29, 53, 64, 0.72);
  --line: rgba(29, 53, 64, 0.16);
  --card: #fbfcfa;
  --panel: #24414f;
  --panel-2: #16303c;
  --stripe: rgba(29, 53, 64, 0.09);
  color-scheme: light;
}

:root[data-theme='night'] {
  --bg: #152833;
  --ink: #f3f4f0;
  --accent-text: #6fc7b1;
  --primary-text: #efc78a;
  --label-1: #c99a4a;
  --label-2: #5fa9c4;
  --label-3: #3fa98c;
  --focus: #efc78a;
  --control: rgba(243, 244, 240, 0.55);
  --selected: #efc78a;
  --on-selected: #152833;
  --on-accent: #152833;
  --primary-edge: rgba(243, 244, 240, 0.55);
  --secondary-edge: rgba(243, 244, 240, 0.55);
  --sub: rgba(243, 244, 240, 0.62);
  --subtle: rgba(243, 244, 240, 0.66);
  --line: rgba(243, 244, 240, 0.16);
  --card: #1e3945;
  --panel: #10202a;
  --panel-2: #0d1b23;
  --stripe: rgba(243, 244, 240, 0.07);
  color-scheme: dark;
}
```

---

## 🇬🇧 English

### The 5 rules

1. **Always go through tokens**: colour → semantic token → Tailwind class. Never a hardcoded colour in a component.
2. **A background colour is never text**: to write in a brand colour, use its `-text` variant (on light surfaces) or `-on-panel` variant (on dark surfaces). These variants pass 4.5:1.
3. **Text on a coloured fill = the `on-*` token**: `on-primary` (ink) on gold, `on-selected` (cream in day, ink in night) on the selected state. Never pure white text.
4. **Meaningful outlines and states = 3:1 minimum**: `control` for control outlines, `selected` for the selected state, `ring` (= `focus`) for focus. Decorative hairlines stay on `line`.
5. **Mint and terracotta are accents, not text**: they decorate or fill. On light surfaces they do not reach 3:1 (see [Decorative colours](#colours-used-only-for-decoration)). For text, use their variant.

### Brand palette

| Role | Name | Tailwind → CSS token | Day | Night | Usage |
| --- | --- | --- | --- | --- | --- |
| Primary | Pale gold | `primary` → `--gold` | `#efc78a` | `#efc78a` | Solid buttons, active states (ink text on top) |
| Accent (decor) | Mint | `accent` → `--accent`, `mint` → `--mint` | `#4fb39c` | `#4fb39c` | Dots, hairlines, decorative markers |
| Warm accent | Terracotta | `highlight` → `--highlight` | `#e08a5c` | `#e08a5c` | Rare emphasis, decoration |
| Background | Paper | `background` → `--bg` | `#f3f4f0` | `#152833` | Page background |
| Text | Blue ink | `foreground` → `--ink` | `#1d3540` | `#f3f4f0` | Primary text |

The `secondary` token is not a brand colour: it points to `--card` (a surface).

### Text variants

A brand colour never writes directly onto a surface: it goes through its variant.

| Token | Day (on `--bg` `#f3f4f0`) | Night (on `--bg` `#152833`) | Usage |
| --- | --- | --- | --- |
| `--primary-text` | `#866321` (4.98:1) | `#efc78a` (9.55:1) | Accent headings and links |
| `--accent-text` | `#257565` (4.99:1) | `#6fc7b1` (7.58:1) | Mint accent text |
| `--label-1` | `#7d5f25` (5.38:1) | `#c99a4a` (5.93:1) | Category label 1 |
| `--label-2` | `#2f6f85` (5.09:1) | `#5fa9c4` (5.75:1) | Category label 2 |
| `--label-3` | `#257565` (4.99:1) | `#3fa98c` (5.25:1) | Category label 3 |

On dark panels (`--panel`, `--panel-2`), use the `-on-panel` variants:

| Token | Day (on `--panel` `#24414f`) | Night (on `--panel` `#10202a`) | Usage |
| --- | --- | --- | --- |
| `--on-panel` | `#f3f4f0` (9.78:1) | `#f3f4f0` (15.06:1) | Text on panel |
| `--accent-on-panel` | `#6fc7b1` (5.39:1) | `#6fc7b1` (8.30:1) | Mint accent on panel |
| `--highlight-on-panel` | `#f0a277` (5.22:1) | `#f0a277` (8.03:1) | Emphasis on panel |

### Surfaces

| Name | Token | Day | Night | Usage |
| --- | --- | --- | --- | --- |
| Page background | `--bg` → `--color-background` | `#f3f4f0` | `#152833` | Page background |
| Text | `--ink` → `--color-foreground` | `#1d3540` | `#f3f4f0` | Primary text |
| Card | `--card` → `--color-card`, `--color-muted`, `--color-secondary` | `#fbfcfa` | `#1e3945` | Cards, modal |
| Panel | `--panel` → `--color-panel` | `#24414f` | `#10202a` | Dark blocks (hero terminal, banners) |
| Panel 2 | `--panel-2` → `--color-panel-2` | `#16303c` | `#0d1b23` | Darker variant (bars, tabs) |
| Stripes | `--stripe` → `--color-stripe` | `rgba(29,53,64,.09)` | `rgba(243,244,240,.07)` | Very light decorative texture |

### Muted text

| Name | Token | Day | Night | Contrast (day / night, on `--bg`) |
| --- | --- | --- | --- | --- |
| Secondary text | `--sub` → `--color-muted-foreground` | `rgba(29,53,64,.70)` | `rgba(243,244,240,.62)` | 4.79:1 / 6.16:1 |
| Subtle text | `--subtle` → `--color-subtle` | `rgba(29,53,64,.72)` | `rgba(243,244,240,.66)` | 5.08:1 / 6.78:1 |

### Outlines, focus and selected state

| Name | Token | Day | Night | Contrast (day / night, on `--bg`) |
| --- | --- | --- | --- | --- |
| Decorative hairline | `--line` → `--color-border`, `--color-input` | `rgba(29,53,64,.16)` | `rgba(243,244,240,.16)` | Not applicable (decorative) |
| Control outline | `--control` → `--color-control` | `rgba(29,53,64,.55)` | `rgba(243,244,240,.55)` | 3.19:1 / 5.17:1 |
| Focus | `--focus` → `--color-ring` | `#1d3540` | `#efc78a` | 11.62:1 / 9.55:1 |
| Selected | `--selected` → `--color-selected` | `#1d3540` | `#efc78a` | 11.62:1 / 9.55:1 |
| Text on selected | `--on-selected` → `--color-on-selected` | `#f3f4f0` | `#152833` | 11.62:1 / 9.55:1 |

In high contrast (`data-contrast='high'`), `--sub` and `--subtle` go to 90 % opacity, `--line` to 55 %, and `--stripe` rises to 18 % (day) or 20 % (night).

### Solid buttons

- **Text**: ink (`on-primary`) on gold passes easily: 8.07:1 in day, 9.55:1 in night.
- **Button shape**: in day mode the gold fill reaches only **1.44:1** against the paper, and its outline (`--primary-edge`) is transparent. The button is recognised by its text and position, but its shape alone does not reach 3:1 (WCAG 1.4.11). Fix this if the shape must carry meaning, for example with a `--control` outline in day mode.
- **Night**: gold stands out clearly on the background (9.55:1); no outline needed.
- `--primary-edge` and `--secondary-edge` are transparent in day, cream at 55 % in night.

### Colours used only for decoration

Mint (`--accent`) on the light paper (2.30:1) and terracotta (`--highlight`, 2.39:1) are reserved for decorative elements: dots, diamonds, bars. They carry no information on their own. When information must be visible on the light background, use `--accent-text` or `--selected`.

### Interface colours

| Name | Token | HEX | Usage |
| --- | --- | --- | --- |
| Destructive | `--color-destructive` (hardcoded in `@theme`) | `#a8473d` | Errors, deletion, irreversible actions |

Success and info have no dedicated token.

### CSS variables (source)

Excerpt from [`assets/css/main.css`](../../assets/css/main.css) — the file is the reference, not this document. The French section above contains the same block.
