import { test, expect } from '@playwright/test';

const URL_LISTA = 'http://localhost:3000/lista_motoristas';

function gerarEmail(): string {
    return `teste${Date.now()}@gmail.com`;
}

function gerarCNH(): string {
  
  const timestamp = Date.now();
  return `1234567${String(timestamp).slice(-1)}3`;
}

function gerarTelefone(): string {
    const num = Math.floor(Math.random() * 89999999) + 10000000;
    return `889${num}`; // 11 dígitos únicos
}


async function abrirEdicao(page: any) {
    await page.goto(URL_LISTA);
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editMotorista**', { timeout: 15000 });
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('input', { state: 'visible', timeout: 10000 });
}

async function verificarResultado(page: any, descricao: string) {
    await page.waitForTimeout(5000);
    const url = page.url();
    console.log(`[${descricao}] URL: ${url}`);

    const salvando = await page.getByText(/salvando|atualizando/i).isVisible().catch(() => false);
    if (salvando) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema travou em "${descricao}"`).toBe(true);
    }

    if (url.includes('lista_motoristas')) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema aceitou "${descricao}" e redirecionou`).toBe(true);
    }

    expect(url).toMatch(/editMotorista/);
    console.log(`[OK] Sistema bloqueou: "${descricao}"`);
}

test('borda: nome com 1 caractere', async ({ page }) => {
    await abrirEdicao(page);

    await page.locator('input').nth(0).fill('A');
    await page.locator('input').nth(1).fill(gerarEmail());
    await page.locator('input').nth(2).fill(gerarTelefone());
    await page.locator('input').nth(3).fill(gerarCNH());

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'nome com 1 caractere');
});

test('borda: nome com 255 caracteres', async ({ page }) => {
    await abrirEdicao(page);

    await page.locator('input').nth(0).fill('A'.repeat(255));
    await page.locator('input').nth(1).fill(gerarEmail());
    await page.locator('input').nth(2).fill(gerarTelefone());
    await page.locator('input').nth(3).fill(gerarCNH());

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'nome com 255 caracteres');
});


test('borda: nome com caracteres especiais', async ({ page }) => {
    await abrirEdicao(page);

    await page.locator('input').nth(0).fill('@#$%¨&*!');
    await page.locator('input').nth(1).fill(gerarEmail());
    await page.locator('input').nth(2).fill(gerarTelefone());
    await page.locator('input').nth(3).fill(gerarCNH());

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'nome com caracteres especiais');
});