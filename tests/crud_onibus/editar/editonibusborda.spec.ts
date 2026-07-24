import { test, expect } from '@playwright/test';

const URL_LISTA = 'http://localhost:3000/lista_onibus';

function gerarPlaca(): string {
    const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const L = () => letras[Math.floor(Math.random() * letras.length)];
    const N = () => Math.floor(Math.random() * 10);
    return `${L()}${L()}${L()}${N()}${L()}${N()}${N()}`;
}

function gerarDescricao(): string {
    return `rota editada ${Date.now()}`;
}

async function abrirEdicao(page: any) {
    await page.goto(URL_LISTA);
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editOnibus**', { timeout: 15000 });
    await page.waitForLoadState('networkidle');
}

async function selecionarMotorista(page: any) {
    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');
}

async function selecionarRota(page: any) {
    const rotaSelect = page.locator('select[name="route_id"]');
    await rotaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    const primeiraRota = await rotaSelect.locator('option').nth(1).getAttribute('value');
    await rotaSelect.selectOption(primeiraRota ?? '');
}

async function verificarResultado(page: any, descricao: string) {
    await page.waitForTimeout(5000);
    const url = page.url();
    console.log(`[${descricao}] URL: ${url}`);

    const salvando = await page.getByText(/salvando|atualizando/i).isVisible().catch(() => false);
    if (salvando) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema travou em "${descricao}"`).toBe(true);
    }

    if (url.includes('lista_onibus')) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema aceitou "${descricao}" e redirecionou`).toBe(true);
    }

    expect(url).toMatch(/editOnibus/);
    console.log(`[OK] Sistema bloqueou: "${descricao}"`);
}



test('borda: placa com 1 caractere', async ({ page }) => {
    await abrirEdicao(page);

    await page.locator('input').nth(0).fill('A');
    await page.locator('input').nth(1).fill('25');
    await selecionarMotorista(page);
    await selecionarRota(page);
    await page.getByRole('textbox', { name: /ingá|descrição|rota/i }).fill(gerarDescricao());

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'placa com 1 caractere');
});

test('borda: placa com formato inválido', async ({ page }) => {
    await abrirEdicao(page);

    await page.locator('input').nth(0).fill('AAAAAAA'); 
    await page.locator('input').nth(1).fill('25');
    await selecionarMotorista(page);
    await selecionarRota(page);
    await page.getByRole('textbox', { name: /ingá|descrição|rota/i }).fill(gerarDescricao());

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'placa com formato inválido');
});

test('borda: capacidade zero', async ({ page }) => {
    await abrirEdicao(page);

    await page.locator('input').nth(0).fill(gerarPlaca());
    await page.locator('input').nth(1).fill('0');
    await selecionarMotorista(page);
    await selecionarRota(page);
    await page.getByRole('textbox', { name: /ingá|descrição|rota/i }).fill(gerarDescricao());

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'capacidade zero');
});

test('borda: capacidade negativa', async ({ page }) => {
    await abrirEdicao(page);

    await page.locator('input').nth(0).fill(gerarPlaca());
    await page.locator('input').nth(1).fill('-1');
    await selecionarMotorista(page);
    await selecionarRota(page);
    await page.getByRole('textbox', { name: /ingá|descrição|rota/i }).fill(gerarDescricao());

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'capacidade negativa');
});

