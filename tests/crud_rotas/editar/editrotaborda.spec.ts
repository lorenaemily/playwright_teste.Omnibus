import { test, expect } from '@playwright/test';

const URL_LISTA = 'http://localhost:3000/lista_rotas';

async function abrirEdicao(page: any) {
    await page.goto(URL_LISTA);
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editRota**', { timeout: 15000 });
    await page.waitForLoadState('networkidle');
}

async function preencherCEP(page: any, cep: string) {
    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill(cep);
    const botaoBuscar = page.getByRole('button', { name: 'Buscar' });
    await expect(botaoBuscar).toBeEnabled({ timeout: 5000 });
    await botaoBuscar.click();
    await page.waitForTimeout(2000);
}

async function selecionarEndereco(page: any) {
    const enderecoSelect = page.getByRole('combobox').first();
    await enderecoSelect.waitFor({ state: 'visible', timeout: 10000 });
    const primeiraOpcao = await enderecoSelect.locator('option').nth(1).getAttribute('value');
    await enderecoSelect.selectOption(primeiraOpcao ?? '');
}

async function selecionarMotorista(page: any) {
    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="driver_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await motoristaSelect.selectOption({ index: 1 });
}

async function selecionarEscola(page: any) {
    const escolaSelect = page.locator('select[name="school_id"]');
    await escolaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="school_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await escolaSelect.selectOption({ index: 1 });
}

async function verificarResultado(page: any, descricao: string) {
    await page.waitForTimeout(5000);
    const url = page.url();
    console.log(`[${descricao}] URL: ${url}`);

    const salvando = await page.getByText(/salvando|atualizando/i).isVisible().catch(() => false);
    if (salvando) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema travou em "${descricao}"`).toBe(true);
    }

    if (url.includes('lista_rotas')) {
        expect(false, `FALHA DE VALIDAÇÃO: sistema aceitou "${descricao}" e redirecionou`).toBe(true);
    }

    expect(url).toMatch(/editRota/);
    console.log(`[OK] Sistema bloqueou: "${descricao}"`);
}

test('borda: nome da rota com 1 caractere', async ({ page }) => {
    await abrirEdicao(page);

    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('A');
    await preencherCEP(page, '62910-000');
    await selecionarEndereco(page);
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('ponto teste');
    await page.locator('input[name="departure_time"]').fill('08:00');
    await selecionarMotorista(page);
    await selecionarEscola(page);

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'nome da rota com 1 caractere');
});

test('borda: nome da rota com 255 caracteres', async ({ page }) => {
    await abrirEdicao(page);

    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('A'.repeat(255));
    await preencherCEP(page, '62910-000');
    await selecionarEndereco(page);
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('ponto teste');
    await page.locator('input[name="departure_time"]').fill('08:00');
    await selecionarMotorista(page);
    await selecionarEscola(page);

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'nome da rota com 255 caracteres');
});

test('borda: nome com caracteres especiais', async ({ page }) => {
    await abrirEdicao(page);

    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('@#$%¨&*!');
    await preencherCEP(page, '62910-000');
    await selecionarEndereco(page);
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('ponto teste');
    await page.locator('input[name="departure_time"]').fill('08:00');
    await selecionarMotorista(page);
    await selecionarEscola(page);

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();
    await verificarResultado(page, 'nome com caracteres especiais');
});

