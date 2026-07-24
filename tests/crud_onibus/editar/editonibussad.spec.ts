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

test('não deve editar ônibus com campos vazios', async ({ page }) => {
    const novaPlaca      = '';
    const novaDescricao  = '';

    await page.goto('http://localhost:3000/lista_onibus');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editOnibus**', { timeout: 15000 });
    await page.waitForLoadState('networkidle');

    const inputPlaca = page.locator('input').nth(0);
    await inputPlaca.waitFor({ state: 'visible', timeout: 10000 });
    await inputPlaca.clear();
    await inputPlaca.fill(novaPlaca);

    const inputCapacidade = page.locator('input').nth(1);
    await inputCapacidade.clear();
    await inputCapacidade.fill('');

    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    const primeiroMotorista = await motoristaSelect.locator('option').nth(0).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    const inputDescricao = page.getByRole('textbox', { name: /ingá|descrição|rota/i });
    await inputDescricao.clear();
    await inputDescricao.fill(novaDescricao);

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();

    await expect(page).toHaveURL(/editOnibus/, { timeout: 15000 });

});

test('não deve editar ônibus com placa inválida', async ({ page }) => {
    const novaPlaca      = '1234ABC';
    const novaDescricao  = `rota editada ${gerarNumeroAleatorio()}`;

    console.log(`[DESCRIÇÃO GERADA] ${novaDescricao}`);

    await page.goto('http://localhost:3000/lista_onibus');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editOnibus**', { timeout: 15000 });
    await page.waitForLoadState('networkidle');

    const inputPlaca = page.locator('input').nth(0);
    await inputPlaca.waitFor({ state: 'visible', timeout: 10000 });
    await inputPlaca.clear();
    await inputPlaca.fill(novaPlaca);

    const inputCapacidade = page.locator('input').nth(1);
    await inputCapacidade.clear();
    await inputCapacidade.fill('30');

    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    const inputDescricao = page.getByRole('textbox', { name: /ingá|descrição|rota/i });
    await inputDescricao.clear();
    await inputDescricao.fill(novaDescricao);

    const rotaSelect = page.locator('select[name="route_id"]');
    await rotaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    const primeiraRota = await rotaSelect.locator('option').nth(1).getAttribute('value');
    await rotaSelect.selectOption(primeiraRota ?? '');

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();

    await expect(page).toHaveURL(/editOnibus/, { timeout: 15000 });

});

test('não deve editar ônibus sem selecionar motorista', async ({ page }) => {
    const novaPlaca      = gerarPlaca();
    const novaDescricao  = `rota editada ${gerarNumeroAleatorio()}`;

    console.log(`[PLACA GERADA]     ${novaPlaca}`);
    console.log(`[DESCRIÇÃO GERADA] ${novaDescricao}`);

    await page.goto('http://localhost:3000/lista_onibus');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editOnibus**', { timeout: 15000 });
    await page.waitForLoadState('networkidle');

    const inputPlaca = page.locator('input').nth(0);
    await inputPlaca.waitFor({ state: 'visible', timeout: 10000 });
    await inputPlaca.clear();
    await inputPlaca.fill(novaPlaca);

    const inputCapacidade = page.locator('input').nth(1);
    await inputCapacidade.clear();
    await inputCapacidade.fill('30');

    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    const primeiroMotorista = await motoristaSelect.locator('option').nth(0).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    const inputDescricao = page.getByRole('textbox', { name: /ingá|descrição|rota/i });
    await inputDescricao.clear();
    await inputDescricao.fill(novaDescricao);

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();

    await expect(page).toHaveURL(/editOnibus/, { timeout: 15000 });

});

test('não deve editar ônibus especificar a capacidade', async ({ page }) => {
    const novaPlaca      = gerarPlaca();
    const novaDescricao  = `rota editada ${gerarNumeroAleatorio()}`;

    console.log(`[PLACA GERADA]     ${novaPlaca}`);
    console.log(`[DESCRIÇÃO GERADA] ${novaDescricao}`);

    await page.goto('http://localhost:3000/lista_onibus');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editOnibus**', { timeout: 15000 });
    await page.waitForLoadState('networkidle');

    const inputPlaca = page.locator('input').nth(0);
    await inputPlaca.waitFor({ state: 'visible', timeout: 10000 });
    await inputPlaca.clear();
    await inputPlaca.fill(novaPlaca);

    const inputCapacidade = page.locator('input').nth(1);
    await inputCapacidade.clear();
    await inputCapacidade.fill('');

    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    const inputDescricao = page.getByRole('textbox', { name: /ingá|descrição|rota/i });
    await inputDescricao.clear();
    await inputDescricao.fill(novaDescricao);

    const rotaSelect = page.locator('select[name="route_id"]');
    await rotaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    const primeiraRota = await rotaSelect.locator('option').nth(1).getAttribute('value');
    await rotaSelect.selectOption(primeiraRota ?? '');

    await page.getByRole('button', { name: 'SALVAR ALTERAÇÕES' }).click();

    await expect(page).toHaveURL(/editOnibus/, { timeout: 15000 });

});