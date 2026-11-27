# Palette de couleurs / Color Palette

**🇫🇷 Colorer un élément : classe Tailwind sémantique (`bg-primary`, `text-primary-text`, `border-control`), jamais une couleur brute (`bg-[#193D32]`).** · **🇬🇧 Color an element: semantic Tailwind class (`bg-primary`, `text-primary-text`, `border-control`), never a raw colour (`bg-[#193D32]`).**

> Source de vérité / source of truth: [`assets/css/main.css`](../../assets/css/main.css) (`@theme inline` tokens + `:root` variables). Usage en composants / in components: [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md). Logique de marque / brand logic: [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md).

Contrastes mesurés sur le rendu réel / contrasts measured on the rendered page: audit DOM des quatre pages (accueil, accessibilité, projets, modale préférences), jour et nuit, 0 échec de texte.

---

## 🇫🇷 Français

### Les 5 règles

1. **Toujours passer par les tokens** : couleur de charte → token sémantique → classe Tailwind. Jamais de couleur codée en dur dans un composant.
2. **Une couleur de fond n'est jamais du texte** : pour écrire en couleur de marque, utiliser la variante `-text` (sur fond clair) ou `-on-panel` (sur fond sombre). Ces variantes passent 4.5:1.
3. **Texte sur fond coloré = la couleur d'encre ou crème du token `on-*`** : `on-primary` (crème) sur vert, `on-accent` (encre) sur ocre. Jamais de texte blanc pur.
4. **Contours et états qui portent du sens = 3:1 minimum** : `control` pour les contours de contrôles, `selected` pour l'état sélectionné, `ring` pour le focus. Les filets décoratifs restent sur `line`.
5. **L'ocre et le terracotta sont des accents** : ocre pour les éléments décoratifs et les fonds sombres, terracotta pour l'emphase chaleureuse. Ni l'un ni l'autre ne sert de texte sur crème sans sa variante.

### Palette de charte

| Rôle | Nom | Token CSS | HEX | Usage |
| --- | --- | --- | --- | --- |
| Couleur principale | Vert sapin velours | `--primary` | `#193D32` | Boutons pleins, panneaux sombres, focus (jour) |
| Couleur secondaire | Bleu denim | `--secondary` | `#466581` | Boutons secondaires, points de statut, catégorie « personnel » |
| Accent lumineux | Ocre doré | `--accent` | `#E5B544` | Marqueurs, anneaux, bordures d'accent, fonds sombres |
| Accent chaleureux | Terracotta | `--highlight` | `#BB7055` | Emphase chaleureuse |
| Arrière-plan | Blanc crème | `--bg` | `#F6F5F0` | Fond de page (jour) |
| Typographie | Noir profond | `--ink` | `#172320` | Texte principal (jour) |

### Variantes de texte

Une couleur de charte n'écrit pas directement sur un fond clair : on passe par sa variante.

| Token | Jour (sur `--bg`) | Nuit (sur `--bg` nuit) | Usage |
| --- | --- | --- | --- |
| `--primary-text` | `#193D32` (10.96:1) | `#7CC4A6` (6.93:1) | Liens, titres d'accent |
| `--secondary-text` | `#466581` (5.59:1) | `#8FA9C2` (5.80:1) | Libellés, catégorie « personnel » |
| `--accent-text` | `#8E6A14` (4.56:1) | `#E5B544` (7.42:1) | Texte d'accent ocre |
| `--highlight-text` | `#9A5239` (5.29:1) | `#E0A08A` (6.44:1) | Texte d'emphase |

Sur les panneaux sombres (`--panel`, `--panel-2`), on utilise les variantes `-on-panel` :

| Token | Valeur | Contraste sur `--panel` (jour) | Contraste (nuit) |
| --- | --- | --- | --- |
| `--on-panel` | `#F6F5F0` | 10.96:1 | 15.71:1 |
| `--secondary-on-panel` | `#8FA9C2` | 4.91:1 | 7.04:1 |
| `--accent-on-panel` | `#E5B544` | 6.28:1 | 9.00:1 |
| `--highlight-on-panel` | `#E0A08A` | 5.45:1 | 7.81:1 |

### Fonds

| Nom | Token | Jour | Nuit | Usage |
| --- | --- | --- | --- | --- |
| Fond de page | `--bg` → `--color-background` | `#F6F5F0` | `#14302A` | Fond de page |
| Texte | `--ink` → `--color-foreground` | `#172320` | `#F6F5F0` | Texte principal |
| Carte | `--card` → `--color-card` | `#FCFBF8` | `#1C3B33` | Cartes, modale |
| Panneau | `--panel` → `--color-panel` | `#193D32` | `#0C1F18` | Blocs sombres (terminal du hero, bannières) |
| Panneau 2 | `--panel-2` | `#0F271F` | `#081611` | Variante plus sombre (barres, onglets) |
| Rayures | `--stripe` | `rgba(23,35,32,.09)` | `rgba(246,245,240,.07)` | Texture décorative très légère |

### Texte atténué

| Nom | Token | Jour | Nuit | Contraste (jour / nuit, sur fond) |
| --- | --- | --- | --- | --- |
| Texte secondaire | `--sub` → `--color-muted-foreground` | `rgba(23,35,32,.70)` | `rgba(246,245,240,.62)` | 5.75:1 / 5.92:1 |
| Texte discret | `--subtle` | `rgba(23,35,32,.72)` | `rgba(246,245,240,.66)` | 6.14:1 / 6.50:1 |

### Contours, focus et état sélectionné

| Nom | Token | Jour | Nuit | Contraste (jour / nuit) |
| --- | --- | --- | --- | --- |
| Filet décoratif | `--line` → `--color-border`, `--color-input` | `rgba(23,35,32,.16)` | `rgba(246,245,240,.16)` | Non concerné (décoratif) |
| Contour de contrôle | `--control` → `--color-control` | `rgba(23,35,32,.55)` | `rgba(246,245,240,.55)` | 3.62:1 / 4.99:1 sur fond |
| Focus | `--focus` → `--color-ring` | `#193D32` | `#E5B544` | 10.96:1 / 7.42:1 sur fond |
| Sélectionné | `--selected` → `--color-selected` | `#193D32` | `#E5B544` | 11.56:1 / 6.40:1 sur carte |
| Texte sur sélectionné | `--on-selected` | `#F6F5F0` | `#172320` | 10.96:1 / 8.50:1 |

En contraste renforcé (`data-contrast='high'`), `--sub`, `--subtle` et `--line` montent en opacité (0.9 et 0.55), et les contours de contrôle passent à 3.6:1 minimum.

### Boutons pleins en nuit

En nuit, les fonds `--primary` (`#2F6B57`) et `--secondary` (`#466581`) sont trop proches du fond pour délimiter seuls un bouton (2.26:1 et 2.31:1). Les boutons pleins reçoivent donc un contour clair (`--primary-edge`, `--secondary-edge`, crème à 55 %, soit 4.99:1). En jour, ces contours sont transparents : le fond suffit.

### Couleurs qui ne servent que de décor

L'ocre sur crème (`--accent` sur `--bg`, 1.74:1) est réservé aux éléments décoratifs : points, losanges, barres. Il ne porte aucune information. Quand une information doit être visible sur crème, on utilise `--accent-text` (4.56:1) ou `--selected`.

### Couleurs de l'interface

| Nom | Token | HEX | Usage |
| --- | --- | --- | --- |
| Destructif | `--color-destructive` | `#A8473D` | Erreurs, suppression, actions irréversibles |

Succès et info n'ont pas de token dédié. Le vert primary et le denim servent de couleurs positives et informatives.

### Variables CSS (source)

Extrait de [`assets/css/main.css`](../../assets/css/main.css) — les valeurs de référence sont celles du fichier, pas celles de ce document.

```css
:root {
  --bg: #f6f5f0;
  --ink: #172320;
  --primary: #193d32;
  --on-primary: #f6f5f0;
  --primary-text: #193d32;
  --secondary: #466581;
  --on-secondary: #f6f5f0;
  --secondary-text: #466581;
  --accent: #e5b544;
  --on-accent: #172320;
  --accent-text: #8e6a14;
  --highlight: #bb7055;
  --highlight-text: #9a5239;
  --focus: #193d32;
  --control: rgba(23, 35, 32, 0.55);
  --selected: #193d32;
  --on-selected: #f6f5f0;
  --primary-edge: transparent;
  --secondary-edge: transparent;
  --on-panel: #f6f5f0;
  --secondary-on-panel: #8fa9c2;
  --accent-on-panel: #e5b544;
  --highlight-on-panel: #e0a08a;
  --sub: rgba(23, 35, 32, 0.7);
  --subtle: rgba(23, 35, 32, 0.72);
  --line: rgba(23, 35, 32, 0.16);
  --card: #fcfbf8;
  --panel: #193d32;
  --panel-2: #0f271f;
  --stripe: rgba(23, 35, 32, 0.09);
  color-scheme: light;
}

:root[data-theme='night'] {
  --bg: #14302a;
  --ink: #f6f5f0;
  --primary: #2f6b57;
  --primary-text: #7cc4a6;
  --secondary-text: #8fa9c2;
  --accent-text: #e5b544;
  --highlight-text: #e0a08a;
  --focus: #e5b544;
  --control: rgba(246, 245, 240, 0.55);
  --selected: #e5b544;
  --on-selected: #172320;
  --primary-edge: rgba(246, 245, 240, 0.55);
  --secondary-edge: rgba(246, 245, 240, 0.55);
  --sub: rgba(246, 245, 240, 0.62);
  --subtle: rgba(246, 245, 240, 0.66);
  --line: rgba(246, 245, 240, 0.16);
  --card: #1c3b33;
  --panel: #0c1f18;
  --panel-2: #081611;
  --stripe: rgba(246, 245, 240, 0.07);
  color-scheme: dark;
}
```

---

## 🇬🇧 English

### The 5 rules

1. **Always go through tokens**: brand colour → semantic token → Tailwind class. Never a hardcoded colour in a component.
2. **A background colour is never text**: to write in a brand colour, use its `-text` variant (on light surfaces) or `-on-panel` variant (on dark surfaces). These variants pass 4.5:1.
3. **Text on a coloured fill = the `on-*` token**: `on-primary` (cream) on green, `on-accent` (ink) on ochre. Never pure white text.
4. **Meaningful outlines and states = 3:1 minimum**: `control` for control outlines, `selected` for the selected state, `ring` for focus. Decorative hairlines stay on `line`.
5. **Ochre and terracotta are accents**: ochre for decorative elements and dark surfaces, terracotta for warm emphasis. Neither is used as text on cream without its variant.

### Brand palette

| Role | Name | CSS token | HEX | Usage |
| --- | --- | --- | --- | --- |
| Primary | Forest green velvet | `--primary` | `#193D32` | Solid buttons, dark panels, focus (day) |
| Secondary | Denim blue | `--secondary` | `#466581` | Secondary buttons, status dots, "personal" category |
| Bright accent | Ochre gold | `--accent` | `#E5B544` | Markers, rings, accent borders, dark surfaces |
| Warm accent | Terracotta | `--highlight` | `#BB7055` | Warm emphasis |
| Background | Cream white | `--bg` | `#F6F5F0` | Page background (day) |
| Typography | Deep ink | `--ink` | `#172320` | Primary text (day) |

### Text variants

A brand colour never writes directly onto a light surface: it goes through its variant.

| Token | Day (on `--bg`) | Night (on night `--bg`) | Usage |
| --- | --- | --- | --- |
| `--primary-text` | `#193D32` (10.96:1) | `#7CC4A6` (6.93:1) | Links, accent headings |
| `--secondary-text` | `#466581` (5.59:1) | `#8FA9C2` (5.80:1) | Labels, "personal" category |
| `--accent-text` | `#8E6A14` (4.56:1) | `#E5B544` (7.42:1) | Ochre text |
| `--highlight-text` | `#9A5239` (5.29:1) | `#E0A08A` (6.44:1) | Emphasis text |

On dark panels (`--panel`, `--panel-2`), use the `-on-panel` variants:

| Token | Value | Contrast on `--panel` (day) | Contrast (night) |
| --- | --- | --- | --- |
| `--on-panel` | `#F6F5F0` | 10.96:1 | 15.71:1 |
| `--secondary-on-panel` | `#8FA9C2` | 4.91:1 | 7.04:1 |
| `--accent-on-panel` | `#E5B544` | 6.28:1 | 9.00:1 |
| `--highlight-on-panel` | `#E0A08A` | 5.45:1 | 7.81:1 |

### Surfaces

| Name | Token | Day | Night | Usage |
| --- | --- | --- | --- | --- |
| Page background | `--bg` → `--color-background` | `#F6F5F0` | `#14302A` | Page background |
| Text | `--ink` → `--color-foreground` | `#172320` | `#F6F5F0` | Primary text |
| Card | `--card` → `--color-card` | `#FCFBF8` | `#1C3B33` | Cards, modal |
| Panel | `--panel` → `--color-panel` | `#193D32` | `#0C1F18` | Dark blocks (hero terminal, banners) |
| Panel 2 | `--panel-2` | `#0F271F` | `#081611` | Darker variant (bars, tabs) |
| Stripes | `--stripe` | `rgba(23,35,32,.09)` | `rgba(246,245,240,.07)` | Very light decorative texture |

### Muted text

| Name | Token | Day | Night | Contrast (day / night, on surface) |
| --- | --- | --- | --- | --- |
| Secondary text | `--sub` → `--color-muted-foreground` | `rgba(23,35,32,.70)` | `rgba(246,245,240,.62)` | 5.75:1 / 5.92:1 |
| Subtle text | `--subtle` | `rgba(23,35,32,.72)` | `rgba(246,245,240,.66)` | 6.14:1 / 6.50:1 |

### Outlines, focus and selected state

| Name | Token | Day | Night | Contrast (day / night) |
| --- | --- | --- | --- | --- |
| Decorative hairline | `--line` → `--color-border`, `--color-input` | `rgba(23,35,32,.16)` | `rgba(246,245,240,.16)` | Not applicable (decorative) |
| Control outline | `--control` → `--color-control` | `rgba(23,35,32,.55)` | `rgba(246,245,240,.55)` | 3.62:1 / 4.99:1 on surface |
| Focus | `--focus` → `--color-ring` | `#193D32` | `#E5B544` | 10.96:1 / 7.42:1 on surface |
| Selected | `--selected` → `--color-selected` | `#193D32` | `#E5B544` | 11.56:1 / 6.40:1 on card |
| Text on selected | `--on-selected` | `#F6F5F0` | `#172320` | 10.96:1 / 8.50:1 |

In high contrast (`data-contrast='high'`), `--sub`, `--subtle` and `--line` gain opacity (0.9 and 0.55), and control outlines reach at least 3.6:1.

### Solid buttons in night mode

In night mode, the `--primary` (`#2F6B57`) and `--secondary` (`#466581`) fills are too close to the background to outline a button on their own (2.26:1 and 2.31:1). Solid buttons therefore get a light outline (`--primary-edge`, `--secondary-edge`: cream at 55 %, 4.99:1). In day mode these outlines are transparent: the fill is enough.

### Colours used only for decoration

Ochre on cream (`--accent` on `--bg`, 1.74:1) is reserved for decorative elements: dots, diamonds, bars. It carries no information. When information must be visible on cream, use `--accent-text` (4.56:1) or `--selected`.

### Interface colours

| Name | Token | HEX | Usage |
| --- | --- | --- | --- |
| Destructive | `--color-destructive` | `#A8473D` | Errors, deletion, irreversible actions |

Success and info have no dedicated token. The primary green and the denim serve as positive and informative colours.

### CSS variables (source)

Excerpt from [`assets/css/main.css`](../../assets/css/main.css) — the file is the reference, not this document. The French section above contains the same block.
