# PearPay

Site institucional fictício da **PearPay**, uma fintech de integração Pix para desenvolvedores. Projeto acadêmico de Web Design feito com HTML5, CSS3 e JavaScript puro — sem frameworks e sem etapa de build.

## Páginas

| Página | Arquivo | Conteúdo |
| --- | --- | --- |
| Início | `index.html` | Hero, proposta de valor e cards de diferenciais |
| Nosso manifesto | `manifesto.html` | Manifesto da marca, princípios e chamada final |
| Briefing do projeto | `briefing.html` | Visão geral, objetivos, público-alvo, design, cronograma e galeria de telas |
| Criar conta | `comecar-agora.html` | Passos de onboarding, formulário demonstrativo e selos de confiança |
| Perguntas frequentes | `faq.html` | Dúvidas sobre taxas e integração |

## Recursos implementados

- **Layout com Flexbox** em header, rodapé e formulários, e **CSS Grid** nos cards e na galeria.
- **Responsividade** com breakpoints em 860px, 720px e 520px (menu empilhado no mobile) e grids com `auto-fit`.
- **Modo escuro** via atributo `data-theme` no `<html>` e variáveis CSS, com botão no cabeçalho de todas as páginas.
  - A preferência é salva em `localStorage`, com fallback para `window.name` quando o armazenamento não está disponível.
  - Respeita também a preferência do sistema (`prefers-color-scheme`) na primeira visita.
- **Animações**: entrada do hero em CSS e efeito de *reveal* ao rolar implementado com `IntersectionObserver`.
- **Interações em JavaScript**: confirmação antes de limpar o formulário (`confirm`), dropdown que fecha ao clicar fora ou com Esc, animações via `classList` e validação no envio com mensagens junto aos campos.
- **Acessibilidade**: HTML semântico, `aria-*` nos controles, estados de foco visíveis, textos alternativos e contraste ajustado.
- **Sem dependências de terceiros** além das fontes do Google Fonts.

## Estrutura

```
projeto2wd-heitor-guilherme/
├── index.html
├── manifesto.html
├── briefing.html
├── comecar-agora.html
├── faq.html
├── css/
│   └── style.css        # tokens, layout, tema claro/escuro, responsividade
├── js/
│   └── main.js          # tema, reveal, dropdown e formulário
└── img/
    ├── pear.webp        # logo
    ├── *.svg            # ícones da interface
    ├── story-illustration.png
    └── tela-*.png       # capturas de tela usadas no briefing
```

## Como visualizar

Não há instalação nem servidor obrigatório:

1. Baixe ou clone o repositório.
2. Abra o `index.html` no navegador.

Para testar com servidor local (recomendado, evita restrições de `file://`):

```bash
# com Python instalado
python -m http.server 8000

# ou com Node.js
npx serve .
```

Depois acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. **Settings** → **Pages**.
2. Em **Source**, selecione **Deploy from a branch**.
3. Branch **main**, pasta **/(root)** e clique em **Save**.

O site fica disponível em `https://<usuario>.github.io/<repositorio>/`.

## Observações

- O formulário de cadastro é **demonstrativo** (`action="#"`), sem backend: o JavaScript valida os dados e mostra a mensagem de sucesso sem enviá-los.
- O modo escuro depende de JavaScript; sem JS o site permanece no tema claro.
- Projeto acadêmico: a marca, os textos e os dados apresentados são fictícios.
