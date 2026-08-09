# 🚀 Pulse Admin - Dashboard Corporativo Real-time

![Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

O **Pulse Admin** é uma plataforma de gestão administrativa de alto nível, desenvolvida com foco em performance, escalabilidade e design moderno. O sistema integra autenticação robusta, banco de dados relacional e atualizações em tempo real para simular um ambiente corporativo SaaS real.

---

## ✨ Funcionalidades Principais

### 🔒 Autenticação & Segurança
- **Sistema de Auth Real:** Cadastro e Login integrados ao Supabase Auth.
- **Segurança RLS (Row Level Security):** Proteção de dados no nível do banco de dados, garantindo que usuários acessem apenas o que lhes é permitido.
- **Perfis Dinâmicos:** Criação automática de perfis de usuário via triggers no Postgres.

### 📊 Dashboard & Analytics
- **Métricas em Tempo Real:** Faturamento, conversão e contagem de usuários atualizados via stream de dados.
- **Gráficos Interativos:** Visualização de evolução de receita e distribuição de vendas usando **Recharts**.
- **BI Integrado:** Inteligência de dados que processa automaticamente os pedidos do banco para gerar insights visuais.

### 📦 Gestão Completa (CRUD)
- **Produtos:** Controle de estoque com busca inteligente e validação via **Zod**.
- **Pedidos:** Registro de vendas com atualização instantânea nos gráficos de faturamento.
- **Financeiro:** Gerenciador de fluxo de caixa com cálculos automáticos de saldo, entradas e saídas.
- **Equipe:** Listagem e gestão de membros da plataforma.

### 📋 Relatórios
- **Exportação CSV:** Geração de arquivos para auditoria externa.
- **Impressão de PDF:** Layout otimizado para relatórios impressos profissionais.

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
| :--- | :--- |
| **Frontend** | React 18 (Vite) + TypeScript |
| **Estilização** | Tailwind CSS 4 + Framer Motion |
| **Estado Global** | Zustand (UI) + TanStack Query v5 (Server State) |
| **Backend / DB** | Supabase (PostgreSQL + Realtime) |
| **Formulários** | React Hook Form + Validação Zod |
| **Ícones** | Lucide React |

---

