# Punk: a árvore inteira como app de Android

Esta pasta é a enciclopédia pronta para virar app. Os arquivos:

- `index.html` e `data/`: a enciclopédia, igual à versão do Claude.
- `manifest.webmanifest`: nome, ícone e cores do app. É o que faz o Chrome oferecer a instalação.
- `sw.js`: guarda tudo no celular para funcionar sem internet.
- `icons/`: os ícones do app.

## 1. Publicar no GitHub Pages (uma vez, uns 10 minutos, pelo computador)

1. Entre em github.com e clique em **New repository**.
2. Dê o nome `punk`. Deixe o repositório **Public**: no plano gratuito, o GitHub Pages só publica repositórios públicos. Clique em **Create repository**.
3. Na página do repositório vazio, clique em **uploading an existing file**.
4. Descompacte o zip no computador. Abra a pasta `punk-app` e arraste para o navegador **o conteúdo dela**: `index.html`, `sw.js`, `manifest.webmanifest` e as pastas `data` e `icons`. Não arraste a pasta `punk-app` em si.
5. Espere a lista de arquivos carregar e clique em **Commit changes**.
6. Vá em **Settings → Pages**. Em *Branch*, escolha `main` e a pasta `/ (root)`, e clique em **Save**.
7. Em um ou dois minutos o endereço aparece no topo da página. Será algo como `https://SEU-USUARIO.github.io/punk/`.

**Teste:** abra esse endereço no computador. A enciclopédia tem que aparecer completa.

## 2. Instalar no celular

1. No Android, abra o endereço no **Chrome**.
2. Toque no menu ⋮ e depois em **Instalar app**. Em algumas versões, a opção se chama *Adicionar à tela inicial → Instalar*.
3. O ícone rosa e preto com "PUNK" aparece na tela inicial. O app abre em tela cheia, sem a barra do navegador.

**Teste:** abra o app uma vez com internet, depois ative o modo avião e abra de novo. Tudo continua funcionando, inclusive os episódios.

## 3. Atualizar quando a enciclopédia mudar

1. No GitHub, envie os arquivos novos por cima dos antigos (*Add file → Upload files*).
2. Abra o `sw.js` no próprio GitHub (ícone de lápis) e troque `punk-v1` por `punk-v2`, depois `punk-v3`, e assim por diante. É isso que avisa os celulares que existe versão nova.
3. No celular, abra o app com internet. Ele baixa a versão nova sozinho; na próxima abertura, ela já aparece.

## 4. Opcional: gerar um APK

1. Com o site publicado, entre em pwabuilder.com.
2. Cole o endereço do GitHub Pages e clique em **Start**.
3. Escolha **Android → Generate Package**.
4. O site entrega um `.apk` para instalar direto (o Android vai pedir para permitir "fontes desconhecidas") e um `.aab`, que é o formato da Play Store. Publicar na Play Store exige conta de desenvolvedor do Google, com taxa única.

## Observações

- As fontes do visual vêm do Google Fonts. O app guarda essas fontes na primeira vez que abre com internet. Se abrir pela primeira vez já sem internet, o texto aparece com a fonte padrão do celular, sem quebrar nada.
- O resultado do quiz fica salvo só naquele aparelho.
