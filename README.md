# 🧪 Testes Automatizados E2E - Playwright & Serverest

Projeto de automação de testes End-to-End (E2E) desenvolvido para a plataforma Front-Serverest utilizando **Playwright**, **TypeScript** e padrões de arquitetura de software para automação de QA.

---

## 🛠️ Tecnologias Utilizadas

* **Linguagem:** TypeScript
* **Framework de Testes:** Playwright
* **Padrão de Projeto:** Page Object Model (POM)
* **Técnicas de Teste:** Partição por Equivalência (Data-Driven Testing)

---

## 🏗️ Estrutura do Projeto

```text
├── pages/
│   ├── LoginPage.ts       # Mapeamento de elementos e ações de Login
│   └── CadastroPage.ts    # Mapeamento de elementos e ações de Cadastro
├── tests/
│   ├── login.spec.ts      # Cenários de Login (Caminho feliz + Partições de Erro)
│   └── cadastro.spec.ts   # Cenários de Cadastro de novos usuários
├── playwright.config.ts   # Configurações globais do Playwright
└── package.json           # Dependências e scripts