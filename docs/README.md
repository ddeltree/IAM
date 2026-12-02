# /docs: pacote de contexto e entregas

O assunto deste repositório é o **`iam-core`**, uma biblioteca de autorização inspirada
no IAM da AWS. Comece pelo [README da raiz](../README.md) e pelo
[README do núcleo](../backend/iam-core/README.md).

## Pacote de contexto

| Pergunta | Onde |
|---|---|
| O que o sistema precisa fazer, e em que ordem? | [`entrega-requisitos/historias-usuario.md`](entrega-requisitos/historias-usuario.md): 16 histórias, de P0 a P3, com critérios de aceite |
| Que decisões tomamos, e por quê? | [`adr/`](adr/): [biblioteca embutida](adr/ADR-001-biblioteca-embutida.md) · [a condição é dado](adr/ADR-002-condicao-como-dado.md) · [o filtro nunca decide](adr/ADR-003-a-poda-nunca-decide.md) |
| Como as peças se encaixam? | C4 em [`c4/`](c4/): [contexto](c4/1-contexto.png) · [container](c4/2-container.png) · [componente](c4/3-componente.png) · [código](c4/4-codigo.png). Classes completas em [`backend/diagrama.puml`](../backend/diagrama.puml) |
| O que uma aplicação chama e o que ela implementa? | [`contrato-da-lib.md`](contrato-da-lib.md): a fachada, as interfaces da `spi` e os erros. Faz o papel do contrato da API: a biblioteca não tem endpoints próprios |
| Qual é o modelo de dados? | o documento de política, em [`contrato-da-lib.md`](contrato-da-lib.md#o-documento-de-política-hu-14), e o diagrama de classes. A biblioteca não tem banco: os dados ficam na aplicação que a usa |
| Que regras o código segue? | [`CLAUDE.md`](../CLAUDE.md) (guia lido pela IA) · [`checkstyle.xml`](../backend/iam-core/checkstyle.xml) (linter do núcleo) · ESLint em `frontend/` e `console-ui/` |

## Entregas

| Entregável | Arquivo |
|---|---|
| Registro de uso de IA | [`uso-de-ia.md`](uso-de-ia.md): ferramentas, estrutura de prompt, tabela de interações, proporção do código, erros da IA |
| Retrospectiva (até duas páginas) | [`retrospectiva.pdf`](retrospectiva.pdf) · fonte em [`retrospectiva.md`](retrospectiva.md) |
| Apresentação | [`entrega-prototipo/slides.pdf`](entrega-prototipo/slides.pdf) · [`slides.html`](entrega-prototipo/slides.html) (abra no navegador e aperte **P** para ver as notas de fala) · fonte em [`slides.md`](entrega-prototipo/slides.md) |
| Demonstração | tour guiado do console: `cd console-ui && pnpm tour` · [`entrega-prototipo/roteiro-demo.md`](entrega-prototipo/roteiro-demo.md) (teclas, atos e plano B) |
| Preparação da equipe | [`entrega-prototipo/preparacao.md`](entrega-prototipo/preparacao.md): quem apresenta o quê, perguntas prováveis e respostas |
| Entregas anteriores | requisitos em [`entrega-requisitos/`](entrega-requisitos/) · arquitetura em [`entrega-arquitetura/`](entrega-arquitetura/) (slides e o prompt das duas propostas) |

Os PDFs se regeneram com [`gerar-pdfs.sh`](gerar-pdfs.sh) (precisa de `marp`, `python3-markdown` e `chromium`).
