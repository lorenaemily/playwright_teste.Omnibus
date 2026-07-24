import { test, expect } from '@playwright/test';

const URL_CADASTRO = 'http://localhost:3000/cadastro_onibus';

function gerarPlaca(): string {
    const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numeros = '0123456789';
    const L = () => letras[Math.floor(Math.random() * letras.length)];
    const N = () => numeros[Math.floor(Math.random() * numeros.length)];
    return `${L()}${L()}${L()}${N()}${L()}${N()}${N()}`;
}

function gerarDescricao(): string {
    return `Rota Borda ${Date.now()}`;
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

    const cadastrando = await page.getByText(/cadastrando/i).isVisible().catch(() => false);
    if (cadastrando) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema travou em "${descricao}"`).toBe(true);
    }

    if (url.includes('lista_onibus')) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema aceitou "${descricao}" e redirecionou`).toBe(true);
    }

    expect(url).toMatch(/cadastro_onibus/);
    console.log(`[OK] Sistema bloqueou: "${descricao}"`);
}

test('borda: placa com 1 caractere', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: ABC1D23' }).fill('A');
    await page.getByPlaceholder('Ex: 45').fill('25');
    await selecionarMotorista(page);
    await selecionarRota(page);
    await page.getByRole('textbox', { name: 'Ex: Ingá - Centro - Timbáuba' }).fill(gerarDescricao());

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'placa com 1 caractere');
});

test('borda: placa com formato inválido', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: ABC1D23' }).fill('AAAAAAA'); // só letras
    await page.getByPlaceholder('Ex: 45').fill('25');
    await selecionarMotorista(page);
    await selecionarRota(page);
    await page.getByRole('textbox', { name: 'Ex: Ingá - Centro - Timbáuba' }).fill(gerarDescricao());

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'placa com formato inválido');
});

test('borda: capacidade zero', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: ABC1D23' }).fill(gerarPlaca());
    await page.getByPlaceholder('Ex: 45').fill('0');
    await selecionarMotorista(page);
    await selecionarRota(page);
    await page.getByRole('textbox', { name: 'Ex: Ingá - Centro - Timbáuba' }).fill(gerarDescricao());

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'capacidade zero');
});

test('borda: capacidade negativa', async ({ page }) => {
    await page.goto(URL_CADASTRO);
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: ABC1D23' }).fill(gerarPlaca());
    await page.getByPlaceholder('Ex: 45').fill('-1');
    await selecionarMotorista(page);
    await selecionarRota(page);
    await page.getByRole('textbox', { name: 'Ex: Ingá - Centro - Timbáuba' }).fill(gerarDescricao());

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await verificarResultado(page, 'capacidade negativa');
});
