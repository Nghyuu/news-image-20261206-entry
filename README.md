[![Bounty](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![Rank](https://make.fun/badge/news-image-20261206/Nghyuu/news-image-20261206-entry/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![Reward](https://make.fun/badge/news-image-20261206/Nghyuu/news-image-20261206-entry/reward.svg)](https://make.fun/bounty/news-image-20261206)

# The World Today — Sunday 6 December 2026

A single newspaper-style front page summing up the world news of
Sunday 6 December 2026, as a 1024x1024 PNG (`entry.png`).

## The stories on the page

- **Lead — Bitcoin crashes below $42,000.** Lowest since January 2024;
  about $3.6bn of leveraged positions wiped out in a day as roughly
  500,000 traders were liquidated, after the 2 December NSA / White House
  warning on post-quantum cryptography. — Reuters
- **F-16 down in the Gulf.** A US F-16 went down near the Strait of
  Hormuz; the pilot ejected and was rescued by an unmanned drone boat.
  Cause under investigation. — WSJ
- **Eight dead in Pakistan mine attack.** Gunmen stormed the Reko Diq
  copper mine; eight hostages were killed, including three foreign
  nationals. — Reuters
- **Tunnel fire kills 26 in China.** A truck blaze in an expressway
  tunnel in Fujian province. — CCTV
- **Doha: Iran warns of escalation.** At the Doha Forum, Foreign Minister
  Abbas Araghchi said the war with the US could go "out of control at
  any moment" and that diplomacy is the only solution. — AP
- **Also: Fort Hood.** Former US Army major Nidal Hasan was executed by
  firing squad at Fort Hood, Texas. — AP

Every story was verified against live reporting on 6 December 2026
before the image was drawn, and each one names its source on the page.
The date, Sunday 6 December 2026, runs in the masthead band.

## How it runs

The image is generated during the build and shipped in this repository
as `assets/entry.png`. The program uses no network: it validates the
bundled image (PNG signature, 1024x1024, at most 1 MiB) and copies it
to `$MAKEFUN_OUTPUT_DIR/entry.png`.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

MIT licensed. Entry for the make.fun competition
`news-image-20261206`.
