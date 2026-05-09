# Criação do Sistema Web: Âmbar Contábil

Este documento descreve o plano arquitetural e de implementação para o desenvolvimento do sistema completo da **Âmbar Contábil**, focado em captação de leads e gestão interna.

## ⚠️ User Review Required

> [!WARNING]
> **Diretório do Projeto:**
> Atualmente estamos dentro da pasta do projeto `Casa San Rafael Antiguidades`. Como o sistema da Âmbar Contábil é um projeto totalmente novo e extenso, recomendo criarmos uma nova pasta na raiz dos seus projetos (ex: `C:\Users\gusta\Documents\projetos\ambar-contabil`). Você está de acordo com a criação desta nova pasta para não misturar os arquivos?

> [!IMPORTANT]
> **Arquitetura (Monorepo vs. Repositórios Separados):**
> O escopo inclui Frontend (Next.js) e Backend (Node.js/Express). Para facilitar o desenvolvimento inicial, proponho criarmos uma estrutura de Monorepo com duas pastas principais:
> - `/frontend`: Contendo o app Next.js, Tailwind, etc.
> - `/backend`: Contendo a API Node.js, Express, Prisma (para conectar ao PostgreSQL).
> Você aprova esta estrutura ou prefere que seja construído tudo como uma aplicação Fullstack Next.js (onde o backend fica dentro de `app/api`)? 

## Estrutura do Banco de Dados (PostgreSQL)

Utilizaremos Prisma ORM (ou Drizzle) no Backend para interagir com o PostgreSQL. O schema inicial conterá:

- **users**: id, name, email, password_hash, role (ADMIN, COLABORADOR), created_at
- **clients**: id, name, document (cpf/cnpj), email, phone, type, status, notes, created_at
- **services**: id, name, description, benefits, price, slug, seo_title, seo_description
- **leads**: id, name, email, phone, message, status (NOVO, EM_CONTATO, CONVERTIDO), notes, created_at
- **posts**: id, title, slug, content, author_id, published, seo_title, seo_description, created_at
- **settings**: id, company_name, contact_email, contact_phone, homepage_hero_title, homepage_hero_subtitle

## Etapas de Implementação Propostas

### Fase 1: Setup do Ambiente e Backend
1. Criar o diretório raiz `ambar-contabil`.
2. Inicializar o backend em Node.js com Express e TypeScript.
3. Configurar a conexão com o banco de dados e criar o schema inicial.
4. Desenvolver endpoints básicos e sistema de autenticação JWT + bcrypt.

### Fase 2: Setup do Frontend Institucional e Painel
1. Inicializar o projeto Next.js com Tailwind CSS na pasta `/frontend`.
2. Criar a estrutura base de UI (estilo SaaS, cores Âmbar, Preto e Branco).
3. Construir as páginas do Site Institucional (Home focada em conversão, Serviços, Contato).
4. Construir o layout do Painel Administrativo (Autenticação, Dashboard, Menu Lateral).

### Fase 3: Integração e Funcionalidades
1. Integrar o Painel de Leads com a API.
2. Criar CRUD de Clientes e Serviços.
3. Configurações e proteção de rotas privadas.

## Verification Plan

- Testar a comunicação entre o app Next.js e a API Express.
- Garantir que a criação de novos leads pela página pública reflete no painel administrativo do banco de dados.
- Verificar responsividade (mobile-first) em diferentes tamanhos de tela.

---
**Por favor, confirme se aprova a criação do projeto em uma nova pasta e a estrutura de pastas separada (frontend/backend) ou se deseja alterar alguma tecnologia!**
