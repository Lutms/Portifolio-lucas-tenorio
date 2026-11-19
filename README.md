# Lucas Tenorio — Currículo e Portfólio

Projeto individual em Next.js e React para a atividade acadêmica. Inclui as cinco páginas exigidas, os projetos cadastrados manualmente e uma consulta à API pública do GitHub.

## Instalação e execução

Use Node.js 22 LTS (o requisito mínimo do Next.js incluído é Node.js 20.9). O lockfile é `package-lock.json`; instale as dependências e inicie o servidor local:

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para validar e iniciar a versão de produção:

```bash
npm test
npm run build
npm start
```

Execute `npm start` somente depois de um build concluído. `node_modules` e `.next` não fazem parte do código-fonte entregue.

## Páginas

- `/`: Home e projetos selecionados.
- `/sobre`: apresentação, tecnologias e módulos utilizados no próprio portfólio.
- `/experiencia-academica`: formação e vivências acadêmicas.
- `/experiencia-profissional`: trajetória profissional.
- `/projetos`: projetos cadastrados e repositórios consultados no GitHub.

## Estrutura

```text
app/                       Páginas, layout, metadados e CSS
components/                Navegação, experiências, projetos e repositórios
data/                      Conteúdo do portfólio e inventário técnico
lib/github.js              Consulta e normalização da API do GitHub
public/assets/images/      Foto e captura do projeto da loja
public/assets/icons/       Favicon SVG
```

