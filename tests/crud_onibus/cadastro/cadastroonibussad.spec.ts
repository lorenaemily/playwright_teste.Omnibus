import { test, expect } from '@playwright/test';

test('não deve cadastrar ônibus com campos vazios', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_onibus');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'CADASTRAR ÔNIBUS' }).click();
    await page.waitForURL(/cadastro_onibus/, { timeout: 10000 });
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'CADASTRAR' }).click();
    await page.waitForTimeout(1000);

    const urlAtual = page.url();
    console.log(`[URL APÓS CADASTRAR] ${urlAtual}`);

    expect(urlAtual,
        'FALHA DE VALIDAÇÃO: sistema cadastrou ônibus com campos vazios'
    ).toMatch(/cadastro_onibus/);
});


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

test('não deve cadastrar um ônibus com placa inválida', async ({ page }) => {
    const placa = '1234ABC';
    const descricaoRota = `teste automatizado ${gerarNumeroAleatorio()}`;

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

    await page.waitForTimeout(3000);

    const urlAtual = page.url();
    console.log(`[URL APÓS CADASTRAR] ${urlAtual}`);

    expect(urlAtual,
        'FALHA DE VALIDAÇÃO: sistema cadastrou ônibus com placa inválida'
    ).toMatch(/cadastro_onibus/);
});


test('não deve cadastrar um ônibus sem selecionar um motorista', async ({ page }) => {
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

    await page.getByRole('textbox', { name: 'Ex: Ingá - Centro - Timbáuba' }).fill(descricaoRota);

    await page.getByRole('button', { name: 'Cadastrar' }).click();

    await page.waitForTimeout(3000);

    const urlAtual = page.url();
    console.log(`[URL APÓS CADASTRAR] ${urlAtual}`);

    expect(urlAtual,
        'FALHA DE VALIDAÇÃO: sistema cadastrou ônibus com placa inválida'
    ).toMatch(/cadastro_onibus/);
});