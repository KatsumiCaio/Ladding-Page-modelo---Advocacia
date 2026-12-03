# Padrão de Engenharia, Issues e Pull Requests — Valença & Monteiro

Este documento define o padrão obrigatório de governança de desenvolvimento, versionamento, abertura de Issues (separadas por Correção, Melhoria ou Nova função) e gerenciamento de entregas via Pull Requests (PRs) para este projeto.

---

## 📋 1. Categorização de Issues no GitHub
Todas as tarefas, bugs, refatorações ou novas funcionalidades devem ser formalizadas previamente como **GitHub Issues** e categorizadas com labels específicas:
1. **[Correção] (Bugfix):** Correção de falhas, erros de compilação, bugs de interface ou comportamentos inesperados.
2. **[Melhoria] (Refactoring / Enhancement):** Otimizações de performance, ajustes de design system, refinamentos de animações (`framer-motion`) ou acessibilidade (WCAG).
3. **[Nova função] (Feature):** Desenvolvimento de novos módulos, integrações ou páginas completas.

---

## 🔀 2. Fluxo de Pull Requests (PRs)
Nenhum código direto na branch principal (`main` / `master`) sem validação prévia. Cada entrega deve ser feita através de um Pull Request estruturado contendo obrigatoriamente:
- **Link / Menção à Issue Relacionada:** (ex: `Closes #12`).
- **O que mudou:** Resumo técnico das alterações realizadas.
- **Validação:** Como o código foi testado e validado (`compile_applet`, `lint_applet`, testes manuais de responsividade).
- **Riscos, Limitações e Próximos Passos:** Possíveis impactos colaterais, dependências ou melhorias futuras.

---

## ✅ 3. Histórico de Issues Já Concluídas (Feitas)

### **Issue #1 [Nova função]:** Desenvolvimento da Landing Page Jurídica Boutique Valença & Monteiro
- **Descrição:** Criação da SPA completa em React 19 + TypeScript + Tailwind CSS + Framer Motion para o escritório Valença & Monteiro (OAB/SP 412.890), incluindo Hero editorial, Bento Grid de especialidades, seção de sócios, metodologia em 3 passos, triagem interativa com WhatsApp e FAQ acoplado.
- **PR #1:** `feat: implement legal boutique landing page (#1)`
  - *Mudanças:* Adicionados componentes visuais responsivos, ícones Lucide, animações orgânicas e modal de agendamento sênior.
  - *Validação:* Compilação bem-sucedida e tipagem verificada sem erros.

### **Issue #2 [Melhoria]:** Refinamento de Motion Design e Estados de Carregamento
- **Descrição:** Aplicação dos princípios de `kylezantos/design-motion-principles` com telas de carregamento (*skeleton screens*), lazy loading de imagens, animações de entrada/saída consistentes com `AnimatePresence`, feedback visual via *toast notifications* e micro-interações táteis nos botões.
- **PR #2:** `refactor: enhance motion design, skeleton loaders, and interactive feedback (#2)`
  - *Mudanças:* Adicionado estado de carregamento inicial, toasts de confirmação de envio e transições suaves de scroll com molas físicas.
  - *Validação:* Testes de build (`compile_applet` & `lint_applet`) aprovados.

### **Issue #3 [Correção]:** Ajustes de Contraste WCAG AAA e Conformidade OAB/SP
- **Descrição:** Ajustes finos de acessibilidade em tipografia e cores, validação do contraste de textos sobre fundo Alabaster (`#F8F7F4`) e Ardósia Meia-Noite (`#11161D`), além de inserção de avisos legais conforme o Provimento 205/2021 da OAB.
- **PR #3:** `fix: wcag contrast compliance and oab disclaimer notices (#3)`
  - *Mudanças:* Cores de texto ajustadas para máxima legibilidade e conformidade ética institucional.
  - *Validação:* Revisão visual por design de produto sênior.

---

## 🚀 4. Sugestões de Issues para Futuras Implementações (Roadmap)

### **Issue #4 [Nova função]:** Módulo de Dashboard Administrativo de Leads
- **Objetivo:** Criar um painel restrito para a equipe jurídica gerenciar os leads gerados pelo seletor de triagem (contatos recebidos, área de interesse e status do atendimento).

### **Issue #5 [Nova função]:** Assinatura Digital de NDA & Upload Seguro
- **Objetivo:** Permitir que o cliente assine um Acordo de Confidencialidade (NDA) eletronicamente e faça upload de documentos iniciais criptografados antes da reunião diagnóstica.

### **Issue #6 [Melhoria]:** Suporte Multilíngue (Internacionalização - i18n)
- **Objetivo:** Adicionar suporte a Inglês e Espanhol para atender a clientes estrangeiros e empresas *cross-border*.

### **Issue #7 [Melhoria]:** Modo Escuro / Dark Mode Nativo
- **Objetivo:** Oferecer alternância de tema entre o clássico Alabaster e um Dark Mode profundo com tons de latão envelhecido para leitura noturna de artigos e teses.

---

*Nota para Agentes de IA / Desenvolvedores:* Antes de realizar qualquer modificação ou implementação neste repositório, consulte este padrão, abra a Issue correspondente se necessário, e estruture o Pull Request seguindo rigorosamente os critérios acima.
