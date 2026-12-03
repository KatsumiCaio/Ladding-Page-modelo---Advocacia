# Esteira de Qualidade e Governança — Valença & Monteiro

Este documento estabelece o padrão rigoroso de qualidade, observabilidade, testes, segurança e arquitetura aplicável a todas as entregas e Pull Requests antes de entrarem na branch principal.

---

## 🔭 1. Observabilidade
Para garantir visibilidade em tempo de execução e detecção proativa de anomalias:
- **Sentry:** Monitoramento de exceções e erros de interface em tempo real (`@sentry/react`).
- **Datadog / New Relic:** APM (Application Performance Monitoring) para rastreio de latência de API e métricas de infraestrutura no Cloud Run.
- **OpenTelemetry:** Coleta padronizada de traces e métricas distribuídas.

---

## 🛠️ 2. Qualidade e Lint de Código
- **Biome:** Formatador e linter ultrarrápido para substituição padronizada de ESLint e Prettier.
- **Commitlint:** Padronização estrita de mensagens de commit (Conventional Commits: `feat`, `fix`, `refactor`, `docs`).
- **Knip:** Detecção de arquivos, dependências e exports não utilizados no projeto.
- **Stryker:** Testes de mutação para avaliar a robustez da suíte de testes unitários.
- **Arch-Contract:** Validação de contratos de arquitetura entre camadas.

---

## 🧪 3. Testes Automatizados & Cobertura
- **Testes Unitários & Integração:** Vitest / React Testing Library para componentes e hooks.
- **End-to-End (E2E):** Playwright para testes automatizados de fluxos críticos de conversão (agendamento, triagem e navegação).
- **Codecov:** Relatório automatizado de cobertura de código integrado ao pipeline de CI/CD.

---

## 🔒 4. Segurança e Operação
- **Rate Limit:** Implementado via `express-rate-limit` no servidor Node.js/Express (`server.ts`) para prevenir ataques de força bruta e DDoS nas rotas de API.
- **Revisão de Segurança:** Análise estática de vulnerabilidades em dependências (`npm audit`) e sanitização de inputs.
- **Performance Budget:** Limites estritos de tamanho de bundle e otimização de ativos estáticos.
- **Separação Frontend / Backend:** Arquitetura limpa desacoplando a SPA Vite do servidor Express (`server.ts`).
- **Termos de Uso e Política de Privacidade:** Documentação jurídica revisada e integrada em conformidade com o Provimento 205/2021 da OAB e LGPD.

---

## 🏛️ 5. Diretrizes de Arquitetura & Código
- **Evitar Overengineering:** Construir soluções diretas e funcionais que atendam aos requisitos de negócio sem complexidade desnecessária.
- **Evitar Bottlenecks:** Otimização de renderização, lazy loading de imagens e assets, e uso eficiente de memoização quando necessário.
- **Componentização desde o início:** Divisão modular de componentes reutilizáveis na pasta `/src/components`.
- **DRY com Critério:** Aplicar *Don't Repeat Yourself* sem criar abstrações prematuras ou acoplamento rígido.
- **Reutilização de Componentes:** Proibida a recriação de componentes já existentes no design system ou biblioteca de ícones.
