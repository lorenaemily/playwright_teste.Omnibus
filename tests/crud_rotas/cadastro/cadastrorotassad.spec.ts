import { test, expect } from '@playwright/test';

test('cadastrar rota com campos vazios', async ({ page }) => {
    const timestamp = Date.now();
    const nomeRota = `Rota Teste${timestamp}`;

    await page.goto('http://localhost:3000/cadastro_rota');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'Cadastrar Rota' }).click();
    await page.waitForURL('**/cadastro_rota', { timeout: 15000 });

});

test('não deve cadastrar rota com cep inválido', async ({ page }) => {
    const timestamp = Date.now();
    const nomeRota = `Rota Teste${timestamp}`;

    await page.goto('http://localhost:3000/cadastro_rota');
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill(nomeRota);

    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('00000-0000');
    await page.getByRole('button', { name: 'Buscar' }).click();

    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('próximo ao mercado');
    await page.locator('input[name="departure_time"]').fill('12:00');

    const selectMotorista = page.locator('select[name="driver_id"]');
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="driver_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await selectMotorista.selectOption({ index: 1 });

    const selectEscola = page.locator('select[name="school_id"]');
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="school_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await selectEscola.selectOption({ index: 1 });

    await page.getByRole('button', { name: 'Cadastrar Rota' }).click();
    await page.waitForURL('**/cadastro_rota', { timeout: 15000 });

});

test('não deve cadastrar rotas com endereço de saída vazio', async ({ page }) => {
    const timestamp = Date.now();
    const nomeRota = `Rota Teste${timestamp}`;

    await page.goto('http://localhost:3000/cadastro_rota');
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill(nomeRota);

    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62910-000');
    await page.getByRole('button', { name: 'Buscar' }).click();

    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('próximo ao mercado');
    await page.locator('input[name="departure_time"]').fill('12:00');

    const selectMotorista = page.locator('select[name="driver_id"]');
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="driver_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await selectMotorista.selectOption({ index: 1 });

    const selectEscola = page.locator('select[name="school_id"]');
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="school_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await selectEscola.selectOption({ index: 1 });

    await page.getByRole('button', { name: 'Cadastrar Rota' }).click();
    await page.waitForURL('**/cadastro_rota', { timeout: 15000 });
});

test('não deve cadastrar rota sem  selecionar motorista', async ({ page }) => {
    const timestamp = Date.now();
    const nomeRota = `Rota Teste${timestamp}`;

    await page.goto('http://localhost:3000/cadastro_rota');
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill(nomeRota);

    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62910-000');
    await page.getByRole('button', { name: 'Buscar' }).click();

    const selectEndereco = page.getByRole('combobox').first();
    await expect(selectEndereco.locator('option')).toHaveCount(2, { timeout: 10000 });
    await selectEndereco.selectOption({ index: 1 });

    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('próximo ao mercado');
    await page.locator('input[name="departure_time"]').fill('12:00');

    const selectEscola = page.locator('select[name="school_id"]');
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="school_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await selectEscola.selectOption({ index: 1 });

    await page.getByRole('button', { name: 'Cadastrar Rota' }).click();
    await page.waitForURL('**/cadastro_rota', { timeout: 15000 });
});

test('não deve cadastrar rota sem selcionar parada final', async ({ page }) => {
    const timestamp = Date.now();
    const nomeRota = `Rota Teste${timestamp}`;

    await page.goto('http://localhost:3000/cadastro_rota');
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill(nomeRota);

    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62910-000');
    await page.getByRole('button', { name: 'Buscar' }).click();

    const selectEndereco = page.getByRole('combobox').first();
    await expect(selectEndereco.locator('option')).toHaveCount(2, { timeout: 10000 });
    await selectEndereco.selectOption({ index: 1 });

    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('próximo ao mercado');
    await page.locator('input[name="departure_time"]').fill('12:00');

    const selectMotorista = page.locator('select[name="driver_id"]');
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="driver_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await selectMotorista.selectOption({ index: 1 });

    await page.getByRole('button', { name: 'Cadastrar Rota' }).click();
    await page.waitForURL('**/cadastro_rota', { timeout: 15000 });

});