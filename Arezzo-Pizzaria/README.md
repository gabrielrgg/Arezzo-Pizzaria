# Arezzo Pizzaria

Landing page da Arezzo com a animação do forno de esteira Pietro, cardápio de 58 sabores e pedido pelo WhatsApp. Todas as fotos e miniaturas do cardápio estão em `public/images`.

## Desenvolvimento

Use Node.js 22.12 ou superior. Na pasta do projeto, execute:

```sh
npm ci --legacy-peer-deps
npm run dev
```

Para verificar o projeto:

```sh
npm test
npm run build
```

Para publicar em hospedagem estática, use o conteúdo de `.output/public` gerado pelo build.

Os ingredientes e números dos sabores ficam em `src/data/pizzas.ts`. O vínculo entre fotos e sabores fica em `src/data/menu-photos.ts`. A animação usa `PrepStory.tsx` e `OvenScene.tsx`, em `src/components/arezzo/`.
