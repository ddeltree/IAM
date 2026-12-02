# Histórias de Usuário — IAM Core

> Tema: sistema IAM de autorização declarativa com RBAC/ABAC.  
> Escopo: módulo `backend/iam-core` apenas.  
> Formato pronto para cópia/colagem no Jira; cada HU traz campos recomendados para o quadro.

---

## Legenda de prioridade

| Prioridade | Significado |
|------------|-------------|
| **P0** | Bloqueia tudo o que vem depois; entregar primeiro. |
| **P1** | Essencial para o MVP de autorização. |
| **P2** | Diferencial do produto; pode vir em sprint seguinte. |
| **P3** | Melhoria de operação/observabilidade; entregar por último. |

---

## HU-01 — Avaliar acesso básico

| Campo | Valor |
|-------|-------|
| **Código** | HU-01 |
| **Título** | Avaliar se um principal pode executar uma ação sobre um recurso |
| **Como** | desenvolvedor da aplicação |
| **Quero** | perguntar ao núcleo "este usuário pode fazer X no recurso Y?" |
| **Para que** | minha aplicação possa barrar ou liberar operações em tempo de execução |

**Critérios de aceitação:**

1. Dado um `Principal`, uma `Permission` (ação + tipo de recurso) e um `Resource`, o motor retorna `PERMITIDO`, `NEGAÇÃO_EXPLICITA` ou `NEGAÇÃO_PADRÃO`.
2. Se o tipo do recurso não casar com o tipo da permissão, a resposta é negação padrão com motivo claro.
3. O motor rejeita `principal == null` com negação padrão "nenhum usuário autenticado".

**Prioridade:** P0  
**Dependências:** nenhuma  
**Épico:** Motor de decisão

---

## HU-02 — Modelar principais e recursos sem acoplar domínios

| Campo | Valor |
|-------|-------|
| **Código** | HU-02 |
| **Título** | Representar usuários, grupos, papéis e recursos como interfaces abertas |
| **Como** | desenvolvedor que integra o IAM |
| **Quero** | que `Principal` e `Resource` sejam interfaces que minhas classes já existentes implementem |
| **Para que** | eu não precise herdar de classes do IAM nem duplicar meu modelo de domínio |

**Critérios de aceitação:**

1. `Principal` exige apenas `getId()`, `getName()`, `getStatements()` e `herdaDe()`.
2. `Resource` exige apenas `getType()` e `getId()`; `getPai()` é opcional.
3. É possível adaptar um `record` ou entidade JPA existente sem modificar o IAM.
4. O teste `ExemploDeAdaptacaoTest` comprova a integração com quatro SPIs em um único arquivo.

**Prioridade:** P0  
**Dependências:** HU-01  
**Épico:** Modelo conceitual

---

## HU-03 — Expressar permissões como cláusulas declarativas

| Campo | Valor |
|-------|-------|
| **Código** | HU-03 |
| **Título** | Criar cláusulas de política com efeito, ação, recurso e condição |
| **Como** | administrador de segurança |
| **Quero** | definir uma `Statement` informando `Effect`, `Action`, `Resource` e `Condition` |
| **Para que** | as regras fiquem legíveis, auditáveis e separadas do código de negócio |

**Critérios de aceitação:**

1. É possível criar `Statement.allow(permission)` e `Statement.deny(permission)`.
2. É possível criar cláusulas a partir de padrões, ex.: `Statement.allow("EDITAR_*", "TURMA/*")`.
3. Cada cláusula tem um `sid` identificador; quando omitido, é gerado a partir do conteúdo.
4. Uma cláusula sem condição usa `Condition.SEMPRE`; uma desativada usa `Condition.NUNCA`.

**Prioridade:** P0  
**Dependências:** HU-01, HU-02  
**Épico:** Modelo de política

---

## HU-04 — Condições baseadas em atributos (ABAC)

| Campo | Valor |
|-------|-------|
| **Código** | HU-04 |
| **Título** | Avaliar condições sobre atributos do principal, do recurso e do contexto |
| **Como** | administrador de segurança |
| **Quero** | escrever regras como "o autor pode editar seu próprio post" ou "só durante o horário de aula" |
| **Para que** | uma mesma permissão tenha restrições diferentes para principais diferentes |

**Critérios de aceitação:**

1. Operadores disponíveis: `Igual`, `Diferente`, `Parecido`, `Booleano`, `Nulo`, `Maior`, `MaiorOuIgual`, `Menor`, `MenorOuIgual`, `DataDepois`, `DataAntes`.
2. Prefixos compositores: `ParaAlgumValor:`, `ParaTodoValor:`, `SeExistir:`.
3. Variáveis como `${principal:id}` e `${recurso:autorId}` são resolvidas no contexto da requisição.
4. O contexto publica chaves `principal:*`, `recurso:*`, `<tipo>:*`, `contexto:instante/data/hora` e `requisicao:*`.

**Prioridade:** P0  
**Dependências:** HU-03  
**Épico:** ABAC

---

## HU-05 — Herdar permissões via grupos (RBAC)

| Campo | Valor |
|-------|-------|
| **Código** | HU-05 |
| **Título** | Herdar políticas de grupos aos quais o usuário pertence |
| **Como** | administrador de segurança |
| **Quero** | conceder permissões a um grupo e fazê-las valer para todos os membros |
| **Para que** | eu gerencie permissões por perfil, não usuário a usuário |

**Critérios de aceitação:**

1. `User` pode ser vinculado a múltiplos `Group` via `MembershipManager.link`.
2. O motor percorre o grafo `Principal#herdaDe()` e soma as cláusulas dos grupos.
3. O grafo pode conter ciclos sem travar o motor (conjunto de visitados).
4. Permissões negadas em um grupo vencem permissões concedidas em outro, seguindo a ordem "DENY vence ALLOW".

**Prioridade:** P1  
**Dependências:** HU-02, HU-03  
**Épico:** RBAC

---

## HU-06 — Políticas nomeadas reutilizáveis

| Campo | Valor |
|-------|-------|
| **Código** | HU-06 |
| **Título** | Anexar políticas nomeadas a usuários e grupos |
| **Como** | administrador de segurança |
| **Quero** | criar uma `Policy` com nome e associá-la a vários principais |
| **Para que** | uma única alteração reflita no acesso de todos que a usam |

**Critérios de aceitação:**

1. `Policy` é imutável e identificada por nome.
2. `User.anexar(Policy)` e `Group.anexar(Policy)` fazem as cláusulas valerem sem copiá-las.
3. `desanexar(Policy)` remove o efeito sem apagar as cláusulas inline.
4. Duas políticas com mesmo nome no repositório causam erro na carga, evitando ambiguidade.

**Prioridade:** P1  
**Dependências:** HU-03, HU-05  
**Épico:** Gerenciamento de políticas

---

## HU-07 — Política no recurso para compartilhamento

| Campo | Valor |
|-------|-------|
| **Código** | HU-07 |
| **Título** | Anexar políticas diretamente aos recursos |
| **Como** | dono de um recurso |
| **Quero** | compartilhar meu documento com outra pessoa sem alterar a política dela |
| **Para que** | o controle de acesso fique distribuído e o dono do objeto gerencie seus compartilhamentos |

**Critérios de aceitação:**

1. A aplicação implementa `ResourcePolicyProvider` para entregar a `Policy` de um recurso.
2. O motor considera a política do recurso depois da política do principal.
3. Quem é alcançado é definido por condições sobre `principal:*`, sem campo `Principal` na cláusula.
4. `Decisao.getOrigem()` identifica que a decisão veio do recurso, ex.: `DOCUMENTO/d1`.

**Prioridade:** P1  
**Dependências:** HU-01, HU-03  
**Épico:** Compartilhamento

---

## HU-08 — Papéis (Roles) e sessões temporárias

| Campo | Valor |
|-------|-------|
| **Código** | HU-08 |
| **Título** | Assumir papéis temporários com política de confiança |
| **Como** | usuário com necessidade ocasional de privilégios elevados |
| **Quero** | assumir um papel quando autorizado e ter suas permissões apenas durante a sessão |
| **Para que** | ações administrativas fiquem traceáveis e reversíveis |

**Critérios de aceitação:**

1. `Role` possui cláusulas de permissão e cláusulas de confiança separadas.
2. `Role.confiaEm(condition)` define quem pode assumi-lo.
3. `SessionBroker.assumir(principal, role)` cria uma `Session` apenas se a confiança permitir.
4. Sob uma sessão, `principal:id` passa a ser o id da sessão; quem assumiu fica em `sessao:origem`.
5. A condição "o autor pode editar" não vale automaticamente sob o papel.

**Prioridade:** P1  
**Dependências:** HU-02, HU-03, HU-07  
**Épico:** Privilégio temporário

---

## HU-09 — Explicar decisões de acesso

| Campo | Valor |
|-------|-------|
| **Código** | HU-09 |
| **Título** | Explicar por que um acesso foi permitido ou negado |
| **Como** | usuário que recebeu um erro 403 |
| **Quero** | saber qual cláusula decidiu e por que as demais não serviram |
| **Para que** | eu possa corrigir a política ou entender meus limites |

**Critérios de aceitação:**

1. `AuthorizationEngine.avaliar(...)` retorna `Decisao` com tipo, cláusula decisiva, origem e motivo.
2. `AuthorizationEngine.explicar(...)` retorna `Explicacao` com todas as cláusulas que falam sobre a permissão.
3. Cada cláusula avaliada indica se alcança o recurso e se a condição passou.
4. O contexto resolvido é exposto para comparar valores reais, ex.: `turma:professorId=[7]` vs `principal:id=[9]`.

**Prioridade:** P1  
**Dependências:** HU-01, HU-03, HU-04  
**Épico:** Observabilidade

---

## HU-10 — Consultar "quem pode isto?"

| Campo | Valor |
|-------|-------|
| **Código** | HU-10 |
| **Título** | Consultar quais usuários podem executar uma ação sobre um recurso |
| **Como** | auditor de segurança |
| **Quero** | perguntar "quem pode apagar este arquivo?" |
| **Para que** | eu valide riscos e detecte acessos indevidos |

**Critérios de aceitação:**

1. `PolicyQuery.quemPode(permissao, recurso)` retorna usuários que podem agir **agora**, sem assumir papéis.
2. A poda via `PrincipalConstraintExtractor` reduz candidatos, mas o motor avalia cada sobrevivente.
3. O resultado separa `principais` de `viaPapel` — quem chegaria a poder assumindo um papel.
4. `quemPodeVarrendo` deve sempre concordar com `quemPode` nos testes de referência.

**Prioridade:** P2  
**Dependências:** HU-01, HU-05, HU-08  
**Épico:** Consultas reversas

---

## HU-11 — Consultar "sobre o que posso agir?"

| Campo | Valor |
|-------|-------|
| **Código** | HU-11 |
| **Título** | Filtrar os recursos sobre os quais um principal pode agir |
| **Como** | desenvolvedor da aplicação |
| **Quero** | obter um predicado ou um `WHERE` SQL equivalente às permissões do usuário |
| **Para que** | eu liste apenas objetos visíveis sem carregá-los todos em memória |

**Critérios de aceitação:**

1. `PolicyQuery.ondePosso(principal, permissao)` devolve uma `ResourceConstraint`.
2. `PredicateRenderer` transforma a restrição em `Predicate<Resource>` para filtro em memória.
3. `SqlWhereRenderer` transforma a restrição em `String` para consulta ao banco.
4. Uma chave sem tradução vira `1=1`, nunca `1=0` — prefere-se permissividade de candidatos a exclusão incorreta.
5. `PolicyQuery.filtrar(...)` confirma cada candidato com o motor.

**Prioridade:** P2  
**Dependências:** HU-04, HU-10  
**Épico:** Consultas reversas

---

## HU-12 — Consultar "o que posso fazer aqui?"

| Campo | Valor |
|-------|-------|
| **Código** | HU-12 |
| **Título** | Listar as ações permitidas sobre um recurso em lote |
| **Como** | desenvolvedor de frontend |
| **Quero** | perguntar ao IAM "quais botões este usuário pode ver nesta tela?" |
| **Para que** | a interface reflita permissões reais sem replicar regras no cliente |

**Critérios de aceitação:**

1. `EffectivePermissions.sobre(principal, recurso)` retorna mapa ação → booleano.
2. `EffectivePermissions.explicadas(principal, recurso)` retorna mapa ação → `Decisao`.
3. A consulta usa o `ActionCatalog` fornecido; ações sem catálogo não aparecem.
4. Ações sem alvo (`globais`) são listadas separadamente.

**Prioridade:** P2  
**Dependências:** HU-01, HU-02  
**Épico:** Permissões efetivas

---

## HU-13 — Curingas em ações e recursos

| Campo | Valor |
|-------|-------|
| **Código** | HU-13 |
| **Título** | Usar curingas em ações e padrões de recursos |
| **Como** | administrador de segurança |
| **Quero** | escrever `allow("*", "*")` ou `allow("EDITAR_*", "TURMA/*")` |
| **Para que** | regras amplas sejam expressas em uma única cláusula |

**Critérios de aceitação:**

1. `ActionPattern` suporta `*` e `?` no nome da ação.
2. `ResourcePattern` suporta `*` e `?` no tipo e/ou id do recurso.
3. Cláusulas com curinga são enumeráveis quando há `ActionCatalog`.
4. As consultas `quemPode` e `ondePosso` continuam corretas mesmo com curingas.

**Prioridade:** P2  
**Dependências:** HU-03, HU-12  
**Épico:** Expressividade da política

---

## HU-14 — Serializar e carregar políticas como documentos

| Campo | Valor |
|-------|-------|
| **Código** | HU-14 |
| **Título** | Ler e escrever políticas em documentos JSON/YAML-like |
| **Como** | administrador de segurança |
| **Quero** | exportar e importar políticas como dados, sem recompilar código |
| **Para que** | as regras possam ser versionadas, auditadas e editadas em produção |

**Critérios de aceitação:**

1. `PolicyDocument.escrever(Policy)` gera documento com nome, statements, sid, effect, action, resource e condition.
2. `PolicyDocument.ler(...)` reconstrói uma `Policy` a partir do documento.
3. `PolicyRepository.deDocumento(...)` carrega múltiplas políticas em memória.
4. Documentos malformados lançam exceção com mensagem descritiva, em vez de falhar silenciosamente.

**Prioridade:** P2  
**Dependências:** HU-03, HU-06  
**Épico:** Persistência e configuração

---

## HU-15 — Notificar mudanças em políticas

| Campo | Valor |
|-------|-------|
| **Código** | HU-15 |
| **Título** | Receber notificações quando permissões são concedidas ou revogadas |
| **Como** | operador do sistema |
| **Quero** | registrar em log ou cache invalidado toda vez que uma política mudar |
| **Para que** | eu mantenha cache, auditoria e replicação consistentes |

**Critérios de aceitação:**

1. `User` e `Group` aceitam um `PolicyListener` via `comOuvinte(...)`.
2. O listener é chamado com eventos: `CONCEDIDA`, `REVOGADA`, `NEGADA`, `NEGACAO_REMOVIDA`.
3. O listener padrão é silencioso; nada é escrito na saída sem configuração explícita.
4. Políticas anexadas não disparam eventos ao serem modificadas externamente (o repositório é quem notifica, se quiser).

**Prioridade:** P3  
**Dependências:** HU-05, HU-06  
**Épico:** Operacionalização

---

## HU-16 — Extender operadores de condição

| Campo | Valor |
|-------|-------|
| **Código** | HU-16 |
| **Título** | Registrar operadores de condição customizados |
| **Como** | desenvolvedor da aplicação |
| **Quero** | adicionar operadores específicos do meu domínio sem editar o motor |
| **Para que** | o núcleo permaneça genérico e meu domínio evolua independentemente |

**Critérios de aceitação:**

1. `ConditionOperator` é uma interface com `name()` e `testar(...)`.
2. `IamFactory.operador(...)` registra um novo operador na instância.
3. Operadores padrão ficam em `OperatorRegistry.padrao()`.
4. O mesmo registro é usado pelo motor, pelo carregador de documentos e pelos renderizadores de consulta.

**Prioridade:** P3  
**Dependências:** HU-04  
**Épico:** Extensibilidade

---

## Resumo por prioridade

| Código | Título | Prioridade | Épico |
|--------|--------|------------|-------|
| HU-01 | Avaliar acesso básico | P0 | Motor de decisão |
| HU-02 | Modelar principais e recursos | P0 | Modelo conceitual |
| HU-03 | Expressar permissões como cláusulas | P0 | Modelo de política |
| HU-04 | Condições baseadas em atributos (ABAC) | P0 | ABAC |
| HU-05 | Herdar permissões via grupos (RBAC) | P1 | RBAC |
| HU-06 | Políticas nomeadas reutilizáveis | P1 | Gerenciamento de políticas |
| HU-07 | Política no recurso | P1 | Compartilhamento |
| HU-08 | Papéis e sessões temporárias | P1 | Privilégio temporário |
| HU-09 | Explicar decisões de acesso | P1 | Observabilidade |
| HU-10 | Consultar "quem pode isto?" | P2 | Consultas reversas |
| HU-11 | Consultar "sobre o que posso agir?" | P2 | Consultas reversas |
| HU-12 | Consultar "o que posso fazer aqui?" | P2 | Permissões efetivas |
| HU-13 | Curingas em ações e recursos | P2 | Expressividade da política |
| HU-14 | Serializar e carregar políticas | P2 | Persistência e configuração |
| HU-15 | Notificar mudanças em políticas | P3 | Operacionalização |
| HU-16 | Extender operadores de condição | P3 | Extensibilidade |

---

## Notas para criação no Jira

- **Quadro sugerido:** kanban com colunas *Backlog*, *Refinamento*, *Pronto para dev*, *Em desenvolvimento*, *Em teste*, *Concluído*.
- **Links recomendados:**
  - HU-05 **blocks** HU-10 (sem grupos, "quem pode" é apenas varredura).
  - HU-07 **blocks** HU-08 (papel usa política de recurso para confiança).
  - HU-04 **blocks** HU-11 (filtro depende de extração de restrição).
  - HU-12 **blocks** HU-13 (curinga precisa de catálogo para ser enumerável).
- **Critérios INVEST:** cada HU acima é independente de interface, negociável em escopo, valiosa para quem integra o IAM, estimável, pequena (cabe em uma sprint) e testável pelos critérios listados.
