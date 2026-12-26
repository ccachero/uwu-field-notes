# Ultimate Field Notes

Unofficial, original schematic role-position trainer for Japanese Party Finder strategies in FFXIV Ultimates. Default role: D3 (physical ranged / Dancer).

**Live:** https://ccachero.github.io/uwu-field-notes/

## Tutorial mode

Select a raid, then **Tutorial**. Chapters follow fight order (UWU incl. Garuda, Ifrit, LB transition and final Ultima; TEA incl. Limit Cut; DSR P1–P7; FRU P1–P5). Each chapter contains sequential mechanic cues, shared actions, all eight role instructions, debuff/adjustment warnings and source links. Mark steps reviewed; progress is stored locally per raid and job slot. For supported steps, a schematic thumbnail and buttons jump to the existing Position guide or Practice drill. The example and guide use a fixed sample; practice retains randomized UWU patterns where supported.

25 chapters / 71 instructional steps / 37 board-linked steps. This is an initial macro-based study outline, not a complete encounter timeline. Written-only steps do not imply a validated simulator or complete dynamic debuff route. JP PF source variants still govern. Game8 remains unverified.

## How to practice
- Select UWU, TEA, DSR or FRU, then a mechanic and role. **Tutorial** teaches fight-order cues; Position guide and Practice focus on the drill.
- **Position guide**: choose a step to see the party's assignment and role-specific guidance.
- **Practice**: drag or click to move your role. Focus the board and use WASD or arrow keys; Enter checks your position.
- Toggle hazard cues and other party markers, reveal the target, reset, or select another step. New pattern is available where the UWU drill has variable patterns.
- Read the JP strategy notes and linked references. The new raid modules train fixed assignments and role-group recognition rather than live debuff resolution.

## Coverage

| Raid | JP strategy references | Included positioning drills |
| --- | --- | --- |
| UWU | [New Mintotto](https://jp.finalfantasyxiv.com/lodestone/character/47310454/blog/5401055) | Titan Gaols, Predation, Annihilation, Suppression (existing) |
| TEA | [Lily Doll (Mana) macro](https://jp.finalfantasyxiv.com/lodestone/character/34120564/blog/5274750/) — ぬけまる / ヤ無視20 / 1211 / ヒラ先 / 時間停止脳死 / 断絶34固定 | P1 Jagd-ignore bait & regroup, P2 base spread & Nisi pairs, P3 Inception formation & Wormhole count priority, P4 Final Word stack & spread |
| DSR | [Lily Doll (Mana) macro](https://jp.finalfantasyxiv.com/lodestone/character/34120564/blog/5178834/) — ゼ基ペア / ↓DB↑固定 / 4塔近接 / 赤鎖D / 息吹1△2脳死 / アクモーン2TLB | P2 Strength and Sanctity base groups, P5 Death of the Heavens priority, P6 dragon groups, P7 Akh Morn |
| FRU | [Lily Doll (Mana) macro](https://jp.finalfantasyxiv.com/lodestone/character/34120564/blog/5500375/) — P2 イディル, P3 安置基準, P4–5 ぬけまる | P1 base spread & role split, P2 DD / mirror setup / pair recognition, P3 Apocalypse color sides & boss-relative groups, P4 Darklit Dragonsong setup, P5 Akh Morn & Polarizing Strikes opening |

TEA, DSR, and FRU are an initial set, not exhaustive encounter guides. No Elemental DC-specific strategy was used for the new modules. Party macros vary; selected variants are shown in the UI.

Diagrams are schematic, not exact hitboxes, real-time encounters, or exhaustive spawn geometry. Confirm party macros, debuffs, adjustments, mitigation and in-game cues.

## Supplementary guides

The Japanese macros above are the source of the graded role assignments. Some older videos cover different variants; prioritize the selected PF macro if there is a discrepancy.

- TEA: [Jagd-ignore reference linked by the JP macro](https://www.youtube.com/watch?v=mxy_ZYEYwlE), [Nukemaru Perfect Alexander](https://www.youtube.com/watch?v=9YgDXyUWbiQ).
- DSR: [Nukemaru Thordan](https://www.youtube.com/watch?v=Fbb3L-aPJ3A).
- FRU: [Nukemaru P4](https://www.youtube.com/watch?v=nX2kfaMnCiU), [Nukemaru P5](https://www.youtube.com/watch?v=nzpOdfOyUNo).
- UWU: [Preparation and awakening](https://asellog.com/uwu/), [Garuda](https://asellog.com/uwu-garuda/), [Ifrit](https://asellog.com/uwu-ifrit/), [Titan](https://asellog.com/uwu-titan/), [Predation](https://asellog.com/uwu-predation/), [Annihilation](https://asellog.com/uwu-annihilation/), [Suppression](https://asellog.com/uwu-suppression/).
- Historical UWU geometry cross-check references only (not selected PF strategy): https://ffxiv.tuufless.com/elemental/uwu/04a_predation/ and https://clees.me/guides/uwu/.

Game8 was not verified because its site blocked automated research access.

## Development

Open `index.html` in a browser. No dependencies or build step. Run `node --test tests/*.test.cjs` (or specify the three test files explicitly). GitHub Pages deploys the root of `main`.
