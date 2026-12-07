# Verdeja: versió instal·lable

Aquesta carpeta és Verdeja preparada per penjar a internet i instal·lar-la al mòbil com una app: té la seva icona, s'obre a pantalla completa i funciona sense connexió.

## Què hi ha

- `index.html`: l'app.
- `img/plantes/`: les 65 plantes de mostra, com a fitxers separats. Abans anaven dins l'HTML i feien 5,4 MB; ara l'app en fa 0,3 i les fotos es carreguen quan calen.
- `manifest.webmanifest` i `icons/`: el nom, la icona i els colors de l'app.
- `sw.js`: el que fa que funcioni sense connexió.

## 1. Penjar-la (gratis, des de l'ordinador)

**Opció A: GitHub Pages (recomanada)**

1. Entra a github.com i crea un repositori nou que es digui `verdeja`, públic.
2. Al repositori: *Add file › Upload files* i arrossega-hi **tot el contingut** d'aquesta carpeta (no la carpeta, el que hi ha a dins). *Commit changes*.
3. *Settings › Pages*: a *Branch* tria `main` i `/ (root)`, i *Save*.
4. En un parell de minuts, l'app és a `https://EL-TEU-USUARI.github.io/verdeja/`.

**Opció B: Netlify Drop**

Entra a app.netlify.com/drop, crea un compte i arrossega-hi la carpeta. Et dona una adreça al moment.

## 2. Passar les teves dades

Les dades de Verdeja es guarden al navegador, separades per adreça. La versió nova comença buida, així que primer cal moure-les:

1. Al mòbil, obre a Chrome el fitxer `verdeja-amb-copia.html` (com obries Verdeja fins ara).
2. *Disseny › Importa i exporta › Còpia de seguretat de tot*. Es baixa un fitxer `verdeja-copia-DATA.json`.
3. Obre la teva adreça nova a Chrome, i allà *Importa i exporta › Restaura una còpia* amb aquest fitxer.

## 3. Instal·lar-la al mòbil

A Chrome, amb l'adreça nova oberta: menú ⋮ › *Instal·la l'app* (o *Afegeix a la pantalla d'inici*).

## Quan facis canvis

1. Substitueix els fitxers que hagis canviat.
2. Obre `sw.js` i puja el número de la línia `const VERSIO='verdeja-5'` (a `verdeja-6`, etc.). Si no ho fas, els mòbils continuaran amb la versió guardada.

## Què no funciona fora de Claude

- *Pregunta-ho a Claude* (diagnòstic per foto) i el *reg compartit* depenen de Claude i s'amaguen sols. Per tenir-los fora caldria un servidor propi (fase 2 del pla).
- El temps ve d'Open-Meteo, gratuït per a ús no comercial.
- Les fotos de mostra de Wikimedia porten els crèdits a *Importa i exporta*: no els treguis.
