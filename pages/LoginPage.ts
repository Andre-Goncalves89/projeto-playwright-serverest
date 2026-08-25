import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailInpunt: Locator;
    readonly senhaInput: Locator;
    readonly entrarButton: Locator;
    readonly linkCadastro: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInpunt = page.getByTestId('email');
        this.senhaInput = page.getByTestId('senha');
        this.entrarButton = page.getByTestId('entrar');
        this.linkCadastro = page.getByTestId('cadastrar')
    }

    async navegar() {
        await this.page.goto('https://front.serverest.dev/login')
    }

    async fazerLogin(email: string, senha: string) {
        await this.emailInpunt.fill(email);
        await this.senhaInput.fill(senha);
        await this.entrarButton.click()
    }

    async clicarNoLinkCadastro() {
        await this.linkCadastro.click()
    }
}

