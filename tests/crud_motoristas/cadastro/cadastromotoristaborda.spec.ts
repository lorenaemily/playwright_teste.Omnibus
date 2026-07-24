import { test, expect } from '@playwright/test';

const URL_CADASTRO = 'http://localhost:3000/cadastro_motorista';

function gerarEmail(): string {
    return `teste${Date.now()}@gmail.com`;
}


function gerarCNH(): string {
  
  const timestamp = Date.now();
  return `1234568${String(timestamp).slice(-2)}`;
}

function gerarTelefone(): string {
    const num = Math.floor(Math.random() * 89999999) + 10000000;
    return `889${num}`; // 11 dígitos únicos
}


async function verificarResultado(page: any, descricao: string) {
    await page.waitForTimeout(6000);
    const url = page.url();
    console.log(`[${descricao}] URL: ${url}`);

    const cadastrando = await page.getByText(/cadastrando/i).isVisible().catch(() => false);
    if (cadastrando) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema travou em "${descricao}"`).toBe(true);
    }

    if (url.includes('lista_motoristas')) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema aceitou "${descricao}" e redirecionou`).toBe(true);
    }

    expect(url).toMatch(/cadastro_motorista/);
    console.log(`[OK] Sistema bloqueou: "${descricao}"`);
}



test('borda: nome com 1 caractere', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('A');
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill(gerarTelefone());
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill(gerarCNH());
    await page.getByRole('textbox', { name: 'Mínimo 8 caracteres' }).fill('12345678');
    await page.getByRole('textbox', { name: 'Digite a senha novamente' }).fill('12345678');

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'nome com 1 caractere');
});

test('borda: nome com 255 caracteres', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('A'.repeat(255));
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill(gerarTelefone());
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill(gerarCNH());
    await page.getByRole('textbox', { name: 'Mínimo 8 caracteres' }).fill('12345678');
    await page.getByRole('textbox', { name: 'Digite a senha novamente' }).fill('12345678');

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'nome com 255 caracteres');
});

test('borda: senha com 7 caracteres', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('Jose Teste');
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill(gerarTelefone());
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill(gerarCNH());
    await page.getByRole('textbox', { name: 'Mínimo 8 caracteres' }).fill('1234567');
    await page.getByRole('textbox', { name: 'Digite a senha novamente' }).fill('1234567');

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'senha com 7 caracteres');
});

test('borda: senhas diferentes', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('Jose Teste');
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill(gerarTelefone());
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill(gerarCNH());
    await page.getByRole('textbox', { name: 'Mínimo 8 caracteres' }).fill('12345678');
    await page.getByRole('textbox', { name: 'Digite a senha novamente' }).fill('87654321');

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'senhas diferentes');
});

test('borda: nome com caracteres especiais', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('@#$%¨&*!');
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill(gerarTelefone());
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill(gerarCNH());
    await page.getByRole('textbox', { name: 'Mínimo 8 caracteres' }).fill('12345678');
    await page.getByRole('textbox', { name: 'Digite a senha novamente' }).fill('12345678');

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'nome com caracteres especiais');
});