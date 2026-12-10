# My Wedding

[![Status do deploy em produção (`main`)](https://github.com/Rafaellinos/my-wedding/actions/workflows/workflow.yml/badge.svg?branch=main)](https://github.com/Rafaellinos/my-wedding/actions/workflows/workflow.yml)

Site do casamento de Yasmin e Rafael, celebrado em 21 de outubro de 2023. A página inicial reúne fotos, um contador de tempo desde a cerimônia e as próximas bodas. O convite virtual fica em `/virtual-invite`.

O frontend usa React, React Router e Bootstrap.

## Como rodar localmente

Use Node.js 18, a versão usada na esteira, e Yarn. Na raiz do repositório, execute:

```bash
yarn install --frozen-lockfile
yarn start
```

Abra <http://localhost:3000>.

As páginas ativas não precisam de API. A rota de confirmação de presença está desativada em [`src/App.js`](src/App.js). Caso reative a rota, configure `REACT_APP_FORM_URL` no `.env` com o endereço da API que recebe o formulário.

## Build e testes

```bash
yarn build
yarn test --watchAll=false --runInBand
```

O build gera os arquivos estáticos em `build/`.

O teste em [`src/App.test.js`](src/App.test.js) falha porque renderiza `App` fora do roteador.

## Esteira de deploy

O workflow [Deploy Front Production](.github/workflows/workflow.yml) roda a cada push em `main`. O GitHub Actions instala as dependências com Yarn, gera o build, publica `build/` no Amazon S3 e invalida o cache do Amazon CloudFront. A esteira não roda os testes.
