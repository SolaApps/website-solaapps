# Sola Apps: website

Site institucional da Sola Apps. Página única em `index.html`, publicada pelo GitHub Pages (branch `main`, pasta raiz) em https://solaapps.com.

## Editar os textos do site

Os textos ficam em `content/site.json` e são editados pelo painel em **https://solaapps.com/admin/** (Sveltia CMS).

1. Abra o painel e clique em **Sign In with Token** (entrar com token).
2. Cole um token do GitHub com acesso a este repositório: *Contents: Read and write* (o próprio painel oferece um link para criar o token já com as permissões certas).
3. Edite os textos e clique em **Save** (salvar). O painel grava `content/site.json` na branch `main`.
4. A ação *Aplicar textos no site* copia os textos para o `index.html` e o site atualiza em 1 a 2 minutos.

## Para quem mexe no código

- No `index.html`, cada texto editável fica entre marcadores `<!--cms:chave-->…<!--/cms:chave-->`. Não edite o texto entre os marcadores direto no HTML: ele é sobrescrito pelo `content/site.json`.
- `node scripts/render-content.mjs` aplica o JSON no HTML; `--check` só confere.
- Para tornar um novo texto editável: adicione os marcadores no HTML, o campo em `content/site.json`, a linha em `scripts/render-content.mjs` e o campo em `admin/config.yml`.
