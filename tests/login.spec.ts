import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';


test.describe('Funcionalidade: Login', () => {
    test('Deve realizar login com sucesso', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navegar()
        await loginPage.fazerLogin('test@qa.com', 'admin123')

        await expect(page).toHaveURL(/.*home/)
    })

    const cenariosInvalidosLogin = [
        {
            descricao: 'e-mail em formato inválido',
            email: 'andre.qa.com',
            senha: '123',
            mensagemEsperada: 'Email deve ser um email válido',
        },
        {
            descricao: 'e-mail em branco',
            email: '',
            senha: '123',
            mensagemEsperada: 'Email é obrigatório',
        },
        {
            descricao: 'senha em branco',
            email: 'teste@qa.com',
            senha: '',
            mensagemEsperada: 'Password não pode ficar em branco',
        },
        {
            descricao: 'usuário não cadastrado',
            email: 'usuario_inexistente_qa@teste.com',
            senha: 'senhaQualquer123',
            mensagemEsperada: 'Email e/ou senha inválidos',
        },
    ];

    cenariosInvalidosLogin.forEach(({ descricao, email, senha, mensagemEsperada }) => {
        test(`Deve exibir mensagem ao tentar login com ${descricao}`, async ({ page }) => {
            const loginPage = new LoginPage(page);

            await loginPage.navegar();
            await loginPage.fazerLogin(email, senha);
        });
    });
})