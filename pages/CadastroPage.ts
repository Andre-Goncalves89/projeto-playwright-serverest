import {Page, Locator, expect } from '@playwright/test';

export class CadastroPage {
    readonly page: Page;
    readonly nomeInput: Locator;
    readonly emailInput: Locator;
    readonly senhaInput: Locator;
    readonly cadastroComoAdmCheck: Locator;
    readonly cadastrarButton: Locator;
    readonly linkLogin: Locator;
    readonly mensagemSucesso: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nomeInput = page.getByTestId('nome');
        this.emailInput = page.getByTestId('email');
        this.senhaInput = page.getByTestId('password');
        this.cadastroComoAdmCheck = page.getByTestId('checkbox');
        this.cadastrarButton = page.getByTestId('cadastrar');
        this.linkLogin = page.getByTestId('entrar')
        this.mensagemSucesso = page.getByText('Cadastro realizado com sucesso');
    }

    async navegar() {
        await this.page.goto('https://front.serverest.dev/cadastrarusuarios')
    }

    async realizarCadastro(nome: string, email: string, senha: string) {
        await this.nomeInput.fill(nome);
        await this.emailInput.fill(email);
        await this.senhaInput.fill(senha)
        await this.cadastroComoAdmCheck.click()
        await this.cadastrarButton.click()
    }

    async validarCadastro() {
       await expect(this.mensagemSucesso).toBeVisible();
    }

    async clicarNoLinkLogin() {
        await this.linkLogin.click()
    }
}