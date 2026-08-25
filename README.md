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
```

---

## 🎯 Arquitetura & Estratégia de Testes

### Page Object Model (POM)
Aplicação do padrão POM para isolar seletores e interações com a página (`pages/`) da lógica das asserções dos testes (`tests/`), garantindo código limpo, de fácil manutenção e reuso de componentes.

### Partição por Equivalência (Data-Driven Testing)
Utilização da técnica de design de testes por partição por equivalência para validar regras de negócio do formulário de login via array de cenários e `.forEach()`, cobrindo:
* E-mail em formato inválido
* E-mail em branco
* Senha em branco
* Credenciais inexistentes/não cadastradas

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
* Node.js (versão 18 ou superior)

### Passo a Passo

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/Andre-Goncalves89/projeto-playwright-serverest.git
   ```

2. **Acessar o diretório do projeto:**
   ```bash
   cd projeto-playwright-serverest
   ```

3. **Instalar as dependências:**
   ```bash
   npm install
   ```

4. **Executar a suíte de testes:**

   * **Todos os testes (Headless):**
     ```bash
     npx playwright test
     ```

   * **Apenas testes de Login:**
     ```bash
     npx playwright test tests/login.spec.ts
     ```

   * **Apenas testes de Cadastro:**
     ```bash
     npx playwright test tests/cadastro.spec.ts
     ```

   * **Modo Gráfico (Headed):**
     ```bash
     npx playwright test --headed
     ```

   * **Modo UI do Playwright:**
     ```bash
     npx playwright test --ui
     ```

   * **Visualizar Relatório de Execução:**
     ```bash
     npx playwright show-report
     ```

---

## 👨‍💻 Autor

**André de Araújo Gonçalves**  
*Engenharia de Software / Quality Assurance*