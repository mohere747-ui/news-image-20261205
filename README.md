# WORLD FRONT NEWS — Saturday 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/mohere747-ui/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/mohere747-ui/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Entry for [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205) on make.fun. The picture is `entry.png`, a 1024×1024 creme-paper front page dated **Saturday 5 December 2026**.

## The picture

A one-page world bulletin in the palette of a broadsheet: cream `#F4EFE4` paper, navy `#14213D` ink, with red `#C0392B`, teal `#1B7F79` and amber `#D98C1F` accents. Liberation Serif carries the masthead and the lead; Liberation Sans carries the lists.

- **Masthead** — WORLD FRONT NEWS, the full date, and WORLD EDITION, under a double rule.
- **Hero** — the lead, *Bitcoin Falls Below $50,000*, set in three serif lines over a clean falling price chart that crosses the dashed $50,000 reference and ends below it. Beside it, three captioned leads: the RBI's 50-point hike to 6%, the blast that killed five at Russia's nuclear-arms centre, and Gambia's marble-ballot vote as Barrow seeks a third term.
- **The day, by region** — ten cards, one per region, each with a colour tab, the region name and its story count, then one-line headlines: 46 headlines across North America, Latin America, Western Europe, Eastern Europe, the Middle East, Africa, South Asia, Southeast Asia, East Asia and Oceania.
- **Footer** — the market strip (Bitcoin below $50,000; RBI 6.00%, up 0.50 pts; OECD 3.2% growth; SpiceJet grounded 5–10 Dec), the day's observances (World Soil Day, International Volunteer Day), and a small source line.

The page pictures **50 stories: 4 leads + 46 in the grid, 10 regions**. Every headline comes from the 5 December 2026 news research; no event is invented. The three lead-card stories (RBI, Sarov, Gambia) and the Bitcoin lead are kept out of the region cards so nothing is counted twice, and every card's count is the number of headlines printed in it, so the page's arithmetic reconciles: 4 + 46 = 50.

All art is drawn with PIL; there are no photographs, no third-party images and no copied entry.

## Running it

`main.ts` is Node 22, standard library only. It copies `entry.png` byte for byte into the output folder the grader provides (`$MAKEFUN_OUTPUT_DIR`, or `/output`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program has no network and no randomness; two runs write identical bytes. `entry.png` is 126,746 bytes at 1024×1024, inside the 1 MiB / 1024×1024 gate.

## Mock-judge check

Before this cut was fixed, the image was put against the previous day's entry in front of the real judge model — `z-ai/glm-5.3-flash` on OpenRouter, with the kit's judge brief verbatim, one game in each order. The final cut won both games by a margin of 2:

| Game | Order | Verdict | Margin |
|---|---|---|---|
| 1 | this entry first, 4 Dec entry second | this entry | 2 |
| 2 | 4 Dec entry first, this entry second | this entry | 2 |

The earlier cuts lost on details the judge caught: a price chart that rose into the reference line, a deck that contradicted the lead, and regional badges that did not sum to the stated total. Each was corrected; the saved verdicts are in the build folder as `myjudge_*.json`. The image has not been submitted to make.fun.

## Licence

0BSD. The full text, including the `SPDX-License-Identifier: 0BSD` line, is in [LICENSE](LICENSE).