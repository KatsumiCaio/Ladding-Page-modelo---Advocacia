# Documento de Acompanhamento de Issues e Roadmap — Valença & Monteiro

Este documento consolida o histórico de entregas (Issues concluídas via Pull Requests) e o roadmap estratégico de evoluções futuras para o projeto da Landing Page Jurídica Boutique.

---

## ✅ 1. Histórico de Issues Concluídas (Entregues)

### **Issue #1 [Nova função]:** Desenvolvimento da Landing Page Jurídica Boutique
- **Status:** Concluído (`PR #1`)
- **Descrição:** Criação da SPA completa em React 19 + TypeScript + Tailwind CSS + Framer Motion para o escritório **Valença & Monteiro (OAB/SP 412.890)**.
- **Entregas:**
  - Hero editorial assimétrica com tipografia `Cormorant Garamond` e `Plus Jakarta Sans`.
  - Bento Grid com as 4 áreas de atuação estratégica (Societário, Contratos, Patrimonial, Contencioso).
  - Seção institucional com perfis dos sócios fundadores (Dr. Henrique Valença e Dra. Beatriz Monteiro).
  - Metodologia de atendimento em 3 passos.
  - Seletor inteligente de triagem jurídica com encaminhamento automático e formatado para o WhatsApp.
  - FAQ interativo em acordeão com animações suaves.
  - Rodapé ético institucional em conformidade com o Provimento 205/2021 da OAB.

### **Issue #2 [Melhoria]:** Refinamento de Motion Design e Estados de Carregamento
- **Status:** Concluído (`PR #2`)
- **Descrição:** Aplicação rigorosa dos princípios de *Motion Design* (`kylezantos/design-motion-principles` e `emilkowalski/skills`).
- **Entregas:**
  - Skeleton screen de carregamento inicial boutique.
  - Lazy loading nativo (`loading="lazy"`) em todas as imagens do Unsplash.
  - Transições orgânicas de entrada (`viewport={{ once: true }}`) com curvas `[0.16, 1, 0.3, 1]`.
  - Toast notifications para feedback visual instantâneo nas ações do usuário.
  - Micro-interações táteis em botões e elementos interativos (`whileTap={{ scale: 0.98 }}`).

### **Issue #3 [Correção]:** Ajustes de Contraste WCAG AAA e Conformidade OAB/SP
- **Status:** Concluído (`PR #3`)
- **Descrição:** Revisão de acessibilidade e conformidade regulatória.
- **Entregas:**
  - Ajuste de contraste entre textos e fundos (Alabaster `#F8F7F4` e Ardósia Meia-Noite `#11161D`).
  - Verificação de conformidade com as normas da OAB quanto à publicidade informativa e ética profissional.

---

## 🚀 2. Roadmap: Sugestões de Issues para Futuras Implementações

### **Issue #4 [Nova função]:** Módulo de Dashboard Administrativo de Leads
- **Prioridade:** Média
- **Objetivo:** Criar um painel restrito e seguro para que os sócios gerenciem os contatos e leads originados pelo triador interativo, acompanhando status de atendimento e histórico de solicitações.

### **Issue #5 [Nova função]:** Assinatura Digital de NDA & Upload Seguro
- **Prioridade:** Alta
- **Objetivo:** Adicionar funcionalidade para o cliente assinar eletronicamente um Acordo de Confidencialidade (NDA) e carregar documentos preliminares com criptografia antes da reunião de diagnóstico.

### **Issue #6 [Melhoria]:** Suporte Multilíngue (Internacionalização - i18n)
- **Prioridade:** Baixa
- **Objetivo:** Disponibilizar suporte a Inglês e Espanhol para clientes internacionais e empresas envolvidas em operações *cross-border*.

### **Issue #7 [Melhoria]:** Modo Escuro (Dark Mode) Nativo
- **Prioridade:** Média
- **Objetivo:** Oferecer alternância de tema entre o clássico Alabaster e um Modo Escuro profundo com acabamento em latão fosco para leitura noturna confortável.

---

*Documento gerado e mantido sob o padrão de governança de engenharia e Pull Requests da banca Valença & Monteiro.*
