# Adept

[Portfolio](https://adept132.github.io/) · [На русском](https://adept132.github.io/ru/) · [Kadr AI](https://github.com/adept132/Kadr-AI)

A bilingual site about the Android and Windows tools I build. The [Kadr AI case study](https://adept132.github.io/kadr/) lets you step through a screenshot sequence without sending anything to an AI service.

## Local preview

With Node.js 24, run these commands from the repository root. No npm dependencies are required.

```sh
node source/build.cjs
node source/build.cjs https://adept132.github.io/
node source/check.cjs
```

Open `site/index.html` locally. The production build uses directory URLs. GitHub Actions checks both builds on main and deploys only `production/`.

## Credits

[Manrope](source/assets/Manrope-OFL.txt) is distributed under the SIL Open Font License. The [Kadr icon](source/assets/kadr.svg) comes from [Kadr AI](https://github.com/adept132/Kadr-AI/blob/main/branding/logo/kadr.svg) under [GPL-3.0-only](source/assets/LICENSE).
