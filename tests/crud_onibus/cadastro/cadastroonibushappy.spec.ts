import { test, expect } from '@playwright/test';

function gerarPlaca(): string {
    const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numeros = '0123456789';
    const L = () => letras[Math.floor(Math.random() * letras.length)];
    const N = () => numeros[Math.floor(Math.random() * numeros.length)];
    return `${L()}${L()}${L()}${N()}${L()}${N()}${N()}`;
}

function gerarNumeroAleatorio(): number {
    return Math.floor(Math.random() * 90000) + 10000;
}

test('deve cadastrar um ônibus com sucesso', async ({ page }) => {
    const placa        = gerarPlaca();
    const descricaoRota = `teste automatizado ${gerarNumeroAleatorio()}`;

    console.log(`[PLACA GERADA]      ${placa}`);
    console.log(`[DESCRIÇÃO DA ROTA] ${descricaoRota}`);

    await page.goto('http://localhost:3000/lista_onibus');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'CADASTRAR ÔNIBUS' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: ABC1D23' }).fill(placa);

    await page.getByPlaceholder('Ex: 45').fill('25');

    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); 
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    const rotaSelect = page.locator('select[name="route_id"]');
    await rotaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); 
    const primeiraRota = await rotaSelect.locator('option').nth(1).getAttribute('value');
    await rotaSelect.selectOption(primeiraRota ?? '');

    await page.getByRole('textbox', { name: 'Ex: Ingá - Centro - Timbáuba' }).fill(descricaoRota);

    await page.getByRole('button', { name: 'Cadastrar' }).click();

    await Promise.race([
        expect(page.getByText(/sucesso|cadastrado|salvo/i)).toBeVisible({ timeout: 8000 }),
        page.waitForURL(/lista_onibus/, { timeout: 8000 }),
    ]);

    console.log(`[OK] Ônibus ${placa} cadastrado com sucesso.`);
});