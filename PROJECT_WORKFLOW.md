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

## 📝 3. Exemplo de Histórico de Issues & PRs Atuais do Projeto

### **Issue #1 [Nova função]:** Desenvolvimento da Landing Page Jurídica Boutique Valença & Monteiro
- **Descrição:** Criação da SPA completa em React 19 + TypeScript + Tailwind CSS + Framer Motion para o escritório Valença & Monteiro (OAB/SP 412.890), incluindo Hero editorial, Bento Grid de especialidades, seção de sócios, metodologia em 3 passos, triagem interativa com WhatsApp e FAQ acoplado.
- **PR #1:** `feat: implement legal boutique landing page (#1)`
  - *Mudanças:* Adicionados componentes visuais responsivos, ícones Lucide, animações orgânicas e modal de agendamento sênior.
  - *Validação:* Compilação bem-sucedida (`compile_applet`) e checagem de tipos sem erros (`lint_applet`).
  - *Riscos & Limitações:* Número de WhatsApp fictício configurado para testes; requer substituição pelo número real em produção.
  - *Próximos passos:* Configuração de domínio customizado e integração opcional com CRM.

---

*Nota para Agentes de IA / Desenvolvedores:* Antes de realizar qualquer modificação ou implementação neste repositório, consulte este padrão, abra a Issue correspondente se necessário, e estruture o Pull Request seguindo rigorosamente os critérios acima.
