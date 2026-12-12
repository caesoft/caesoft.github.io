<p align="center">
  <img src="docs/images/logo.svg" alt="CAESoft" width="260">
</p>

<h1 align="center">CAESoft website</h1>

<p align="center">
  <a href="https://github.com/caesoft/caesoft.github.io/actions/workflows/deploy.yml"><img src="https://github.com/caesoft/caesoft.github.io/actions/workflows/deploy.yml/badge.svg" alt="Deploy"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-593EFF" alt="Code under the MIT license"></a>
  <a href="LICENSE-CONTENT"><img src="https://img.shields.io/badge/texts-CC%20BY%204.0-0DEF7C" alt="Texts under CC BY 4.0"></a>
</p>

<p align="center"><a href="README.pt-BR.md">Leia em português</a></p>

Website of the Software Engineering student union of the State University of Pará, Brazil: [caesoft.github.io](https://caesoft.github.io). It serves students on four campuses, up to 1,050 km from the state capital, in Portuguese and [English](https://caesoft.github.io/en).

<p align="center">
  <img src="docs/images/home-desktop.webp" alt="Home page on a computer, with a map of the campuses" width="66%">
  <img src="docs/images/guide-phone.webp" alt="Freshman guide on a phone" width="20.6%">
</p>

## What is inside

- A map of the campuses, drawn from GeoJSON, and a page for each one
- A freshman guide with a grade scale, exam table and extra hours
- The curriculum, checked by a test that adds up every subject
- News with RSS, events, photos, partners and links for students
- Two languages, with texts in JSON and facts in YAML and Markdown

## Make it yours

Are you part of a student union? You can use this project for your own site. Change the facts, the texts, the map and the colors by following [Make it yours](docs/make-it-yours.md).

## Run it

You need [Node.js](https://nodejs.org) 24.

```sh
npm ci
npm run dev
```

The site opens at `http://localhost:4321` and reloads when you save a file.

## Contribute

You can help without knowing how to code. The [documentation](docs/README.md) shows which file to edit for each task, and [CONTRIBUTING.md](CONTRIBUTING.md) explains how to send a change. Found a wrong fact? [Open an issue](https://github.com/caesoft/caesoft.github.io/issues/new/choose), in Portuguese or English.

## Licenses

The code uses the [MIT license](LICENSE) and the texts use [CC BY 4.0](LICENSE-CONTENT). Logos, trademarks and photos of people are not covered. See [NOTICE.md](NOTICE.md).

This site is run by students and is not an official channel of the university. Built by [Jorge Hermes](https://www.jhermesn.dev), [Marcello Santos](https://github.com/marcellosant), [Valdemiro Facundo](https://github.com/valdemirofacundo) and [Thaylan Fonseca](https://github.com/thaylanbf1).
