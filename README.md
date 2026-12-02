# Entregável 3 — Carrinho de compras com React

Aplicação interativa de uma papelaria, construída com React e Tailwind CSS. O projeto demonstra estado, renderização condicional, manipulação de arrays com o spread operator e validação visual de formulário.

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## O que foi implementado

- **Parte 1 — Manipulação e validação de dados:** contador simples usando `useState`, com ações de incrementar e decrementar.
- **Parte 2 — Mini projeto:** catálogo de produtos, adição e remoção no carrinho, total calculado automaticamente e feedback `Adicionado ✓` no botão.
- **Parte 3 — Desafio:** formulário de checkout. Se o nome estiver vazio ao enviar, o campo recebe borda vermelha e uma mensagem de erro usando classes Tailwind.
- **Parte 4 — Reflexão:** resposta abaixo.

## Reflexão: por que não mutar o estado diretamente?

Não devemos fazer `carrinho.push(item)` porque isso altera o mesmo array que já está armazenado no estado. O React identifica mudanças principalmente pela referência do valor; se a referência continua igual, ele pode não perceber a alteração e não renderizar a interface como esperado. Além disso, mutações diretas tornam o fluxo de dados mais difícil de prever e depurar.

Ao usar `[...carrinho, item]`, criamos um novo array, preservando o anterior e garantindo uma nova referência. O React consegue detectar essa mudança, re-renderizar os componentes dependentes e manter o estado mais previsível e imutável.

## Link do repositório

Após criar/publicar o repositório no GitHub, substitua o endereço abaixo pelo link real:

`https://github.com/SEU_USUARIO/entregavel-3`
