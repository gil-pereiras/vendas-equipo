# vendas-equipo

Site de página única para vender equipamentos de escalada, com pedido finalizado pelo WhatsApp.
HTML, CSS e JavaScript puros: não precisa instalar nem compilar nada.

## Como editar

Tudo fica em `produtos.js`:

1. Preencha `whatsapp` com código do país + DDD + número (só dígitos).
2. Cada item tem `quantidade` (unidades iguais) e `estado` ("novo", "usado" ou "" para não mostrar o selo).
3. Coloque as fotos na pasta `fotos/` e liste-as no item: `fotos: ["fotos/corda-1.jpg"]`.
4. Cabeçalho: troque `capa` pelo caminho da sua foto (horizontal, cerca de 2000 px de largura).
5. Sobre mim: preencha os campos em `sobre`.
6. Vendeu? Mude `vendido` para `true`.

**Destacar um produto:** acrescente `destaque: true` no item. Ele vira um banner acima dos demais.

**Baixou o preço:** coloque o valor antigo em `precoAnterior` e o novo em `preco`. Ex.: `preco: 390, precoAnterior: 450`.

Dica para as fotos: proporção 4:3, cerca de 1200 px de largura. O nome do arquivo diferencia maiúsculas de minúsculas.

Para testar no computador, basta abrir `index.html` no navegador.

## Como publicar (GitHub Pages)

1. Leve este código para a branch `main`.
2. No GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Escolha `main` e a pasta `/ (root)` e salve.

Em repositório privado, o GitHub Pages exige plano pago. No plano gratuito, torne o repositório público.

## Editar os produtos pelo site

Abra `admin.html` no endereço do site e entre com uma chave de acesso (token) do GitHub com permissão **Contents: Read and write** somente neste repositório.
