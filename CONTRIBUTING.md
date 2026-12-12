# Contributing

Everyone is welcome, from any campus or any country. By taking part, you agree to the [Code of Conduct](CODE_OF_CONDUCT.md). Issues and pull requests can be in Portuguese or English.

## Fix a text

Open the file on GitHub, click the pencil and propose the change. The [documentation](docs/README.md) tells you which file to edit. If you would rather not touch a file, [open an issue](https://github.com/caesoft/caesoft.github.io/issues/new/choose).

## Change the code

1. Read [docs/tech.md](docs/tech.md) and [docs/structure.md](docs/structure.md).
2. Create a branch from `main`.
3. Run `npm ci` and `npm run dev`.
4. Before opening the pull request, run the checks:

```sh
npm run lint
npm run check
npm test
npm run build
npm run test:site
npm run test:e2e
```

The first time, `test:e2e` needs a browser: `npx --no-install playwright install chromium`. To fix the formatting, run `npm run format`.

CI runs the same commands plus Lighthouse, and blocks the pull request when one fails. For large changes, open an issue first so we can agree on the approach.

## Conventions

- Code, comments, file names and commit messages are in English. What visitors read is in Portuguese and English.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org), with one change each:

```
feat(news): add the 2027 enrollment dates
fix(course): correct the hours of Banco de Dados I
```

## License of your contribution

Code goes under the MIT license and texts under CC BY 4.0. Only send photos you are allowed to publish, with permission from the people in them.
