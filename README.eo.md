[English](README.md) | [中文](README.zh.md) | Esperanto

# dsh-review-spinner

Se DSH-sesio ruligas **revizian** subaganton, ties vico en la maldekstra flanka strio iĝas **malhelprunpurpura** kaj ricevas stangeton ĉe la maldekstra rando. Vi povas daŭre labori en alia konversacio kaj tuj vidi, ke la alia sesio atingis la revizian paŝon; kiam la revizio finiĝas, la vico mem revenas al la ordinara griza turniĝanta cirklo.

![Revizia sesio en la flanka strio](docs/preview.png)

## Kion ĝi rekonas

Vico estas emfazita, se almenaŭ unu **rekta** subaganto de tiu sesio ankoraŭ ruliĝas **kaj** tiu subaganto estas revizia delegado:

- ĝia konstanta nomo enhavas `review` — `reviewer`, `docs-review`, `a11y-review`, `pr-42-review`, …; aŭ
- ĝia kreopriskribo enhavas `复核` — en ĉinaj medioj revizio ofte estas tiel priskribita (`独立复核 登录流程`, …).

Ordinaraj laboraj subagantoj, la propra vico de la sesio kaj ĉiuj aliaj turniĝantaj cirkloj en la aplikaĵo tenas sian normalan teman koloron.

## Instalo

Necesas DSH-profila agordo kun la reta aplikaĵo — DSH `>= 0.2.2-rc.4`.

**Discover (rekomendata)** — ŝaltu la eksperimentan kromaĵon **Custom plugin indexes**, malfermu **Plugins → Discover → Add index source** kaj entajpu:

```
https://raw.githubusercontent.com/popexizhi/dsh-review-spinner/main/market/index.json
```

**El Git** — en **Plugins → Add plugin** entajpu:

```
git+https://github.com/popexizhi/dsh-review-spinner.git
```

Por ripetebla instalo, anstataŭigu `<commit>` per plena 40-signa komito el la historio
(la Discover-listo jam fiksas unu por ĉiu versio):

```
git+https://github.com/popexizhi/dsh-review-spinner.git#<commit>
```

**El loka dosierujo** — kopiu ĉi tiun dosierujon al stabila loko, poste **Plugins → Add plugin** → elektu la dosierujon.

La kromaĵo estas bundle: ĝi registras sin mem kaj ŝarĝiĝas ĉe ĉiu starto. Post la instalo refreŝigu la retan paĝon unufoje. Por malŝalti aŭ malinstali, uzu **Plugins → Installed plugins**.

## Koloro

Defaŭlte malhelprunpurpura `#86198f`: kontrasto proksimume 5.8:1 sur helverda flanka fono (la defaŭlta turniĝanta cirklo de DSH mezuras 2.6:1). Vi povas ŝanĝi ĝin sen modifi la kromaĵon:

```css
:root { --dsh-review-spinner-color: #6d28d9; }
```

## Kiel ĝi funkcias

- Klienta (React) flanko: unu klienta enirejo registras nevideblan markilon en la fenestreton `sidebar.session.row.trailing`, nur por vicoj kun ruliĝanta revizia subaganto. La faktoj pri subagantoj venas el la `subagentCatalog` projekcio de la sesia listo kaj el la komuna sesia statusa hoko.
- Stila flanko: la markilo portas du limigitajn CSS-regulojn. Unu rekolorigas la propran `svg[data-state="ongoing"]` de la gastiganto en tiu vico (koloro, 16px grandeco, 3.2 streko, pli klara fono); la alia pentras 3px stangeton per `box-shadow` sur la vico. Ĉio estas limigita per `:has([data-dsh-review-active])`, do neniu alia vico aŭ cirklo ŝanĝiĝas.

Nenio en DSH mem estas flikita — la kromaĵo uzas nur la publikan klientan fenestreton-API kaj dokumentitajn temajn variablojn.

## Limigoj

- La kongruo baziĝas sur la nomo aŭ priskribo de la subaganto, do revizia delegado kun nek `review` nek `复核` ne estos emfazita.
- Nur rektaj idoj estas kalkulataj; revizio de nepo ne videblas.
- La stilo dependas de la vica markado de la gastiganto (`data-row-key`, `svg[data-state="ongoing"]`). Se estonta DSH-eldono ŝanĝos ilin, la emfazo simple ne plu aperos — la flanka strio mem restas sendifekta.

## Permesilo

MIT
