import { test, expect } from '@playwright/test';
import { CadastroPage } from '../pages/CadastroPage';

test.describe('Funcionalidade: Cadastro', () => {
    test('Deve realizar cadastro com sucesso', async ({page}) => {
        const cadastroPage = new CadastroPage(page);

        await cadastroPage.navegar();
        await cadastroPage.realizarCadastro('Andre', 'test@qa.com.br', 'test123')
        await cadastroPage.validarCadastro()
        
    })
})