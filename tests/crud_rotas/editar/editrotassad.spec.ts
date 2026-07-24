import { test, expect } from '@playwright/test';

test('não deve editar rota com campos vazios', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_rotas');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('');

    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('');

    const enderecoSelect = page.getByRole('combobox').first();
    await enderecoSelect.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(1000); 
    const primeiroEndereco = await enderecoSelect.locator('option').nth(0).getAttribute('value');
    await enderecoSelect.selectOption(primeiroEndereco ?? '');

    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('');

    await page.locator('input[name="departure_time"]').fill('00:00');

    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); 
    const primeiroMotorista = await motoristaSelect.locator('option').nth(0).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    const escolaSelect = page.locator('select[name="school_id"]');
    await escolaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); 
    const primeiraEscola = await escolaSelect.locator('option').nth(0).getAttribute('value');
    await escolaSelect.selectOption(primeiraEscola ?? '');

    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    await expect(page).toHaveURL(/editRota/, { timeout: 15000 });
});


test('não deve editar rota sem o endereço', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_rotas');
    await page.waitForLoadState('networkidle');

    // ── 1. Clica em editar a primeira rota ────────────────────────────────────
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForLoadState('networkidle');

    // ── 2. Preenche o nome da rota ────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('travessa josé xavier ribeiro');

    // ── 3. Preenche e busca o CEP ─────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62900-123');
    await page.getByRole('button', { name: 'Buscar' }).click();

    // ── 4. Aguarda o endereço carregar e seleciona a primeira opção real ───────
    const enderecoSelect = page.getByRole('combobox').first();
    await enderecoSelect.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(1000); // aguarda opções do CEP carregarem
    const primeiroEndereco = await enderecoSelect.locator('option').nth(0).getAttribute('value');
    await enderecoSelect.selectOption(primeiroEndereco ?? '');

    // ── 5. Preenche o ponto de referência ─────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('casa do Emanuel');

    // ── 6. Preenche o horário de saída ────────────────────────────────────────
    await page.locator('input[name="departure_time"]').fill('03:30');

    // ── 7. Aguarda o select de motorista carregar e seleciona a primeira opção ─
    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); // aguarda motoristas carregarem via API
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    // ── 8. Salva as alterações ────────────────────────────────────────────────
    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    // ── 9. Verifica se voltou para a lista ────────────────────────────────────
    await expect(page).toHaveURL(/editRota/, { timeout: 15000 });
});


test('não deve editar rota sem cep', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_rotas');
    await page.waitForLoadState('networkidle');

    // ── 1. Clica em editar a primeira rota ────────────────────────────────────
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForLoadState('networkidle');

    // ── 2. Preenche o nome da rota ────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('travessa josé xavier ribeiro');

    // ── 3. Preenche e busca o CEP ─────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('');


    // ── 5. Preenche o ponto de referência ─────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('casa do Emanuel');

    // ── 6. Preenche o horário de saída ────────────────────────────────────────
    await page.locator('input[name="departure_time"]').fill('03:30');

    // ── 7. Aguarda o select de motorista carregar e seleciona a primeira opção ─
    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); // aguarda motoristas carregarem via API
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    // ── 8. Salva as alterações ────────────────────────────────────────────────
    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    // ── 9. Verifica se voltou para a lista ────────────────────────────────────
    await expect(page).toHaveURL(/editRota/, { timeout: 15000 });
    console.log('[OK] Rota editada com sucesso.');
});

test('não deve editar rota sem o ponto de referência', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_rotas');
    await page.waitForLoadState('networkidle');

    // ── 1. Clica em editar a primeira rota ────────────────────────────────────
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForLoadState('networkidle');

    // ── 2. Preenche o nome da rota ────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('travessa josé xavier ribeiro');

    // ── 3. Preenche e busca o CEP ─────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62900-123');
    await page.getByRole('button', { name: 'Buscar' }).click();

    // ── 4. Aguarda o endereço carregar e seleciona a primeira opção real ───────
    const enderecoSelect = page.getByRole('combobox').first();
    await enderecoSelect.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(1000); // aguarda opções do CEP carregarem
    const primeiroEndereco = await enderecoSelect.locator('option').nth(1).getAttribute('value');
    await enderecoSelect.selectOption(primeiroEndereco ?? '');

    // ── 5. Preenche o ponto de referência ─────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('');

    // ── 6. Preenche o horário de saída ────────────────────────────────────────
    await page.locator('input[name="departure_time"]').fill('03:30');

    // ── 7. Aguarda o select de motorista carregar e seleciona a primeira opção ─
    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); // aguarda motoristas carregarem via API
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    // ── 8. Salva as alterações ────────────────────────────────────────────────
    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    // ── 9. Verifica se voltou para a lista ────────────────────────────────────
    await expect(page).toHaveURL(/editRota/, { timeout: 15000 });
});


test('não deve editar rota sem horário', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_rotas');
    await page.waitForLoadState('networkidle');

    // ── 1. Clica em editar a primeira rota ────────────────────────────────────
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForLoadState('networkidle');

    // ── 2. Preenche o nome da rota ────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('travessa josé xavier ribeiro');

    // ── 3. Preenche e busca o CEP ─────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62900-123');
    await page.getByRole('button', { name: 'Buscar' }).click();

    // ── 4. Aguarda o endereço carregar e seleciona a primeira opção real ───────
    const enderecoSelect = page.getByRole('combobox').first();
    await enderecoSelect.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(1000); // aguarda opções do CEP carregarem
    const primeiroEndereco = await enderecoSelect.locator('option').nth(1).getAttribute('value');
    await enderecoSelect.selectOption(primeiroEndereco ?? '');

    // ── 5. Preenche o ponto de referência ─────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('casa do Emanuel');

    // ── 6. Preenche o horário de saída ────────────────────────────────────────
    await page.locator('input[name="departure_time"]').fill('');

    // ── 7. Aguarda o select de motorista carregar e seleciona a primeira opção ─
    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); // aguarda motoristas carregarem via API
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    // ── 8. Salva as alterações ────────────────────────────────────────────────
    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    // ── 9. Verifica se voltou para a lista ────────────────────────────────────
    await expect(page).toHaveURL(/editRota/, { timeout: 15000 });

});


test('não deve editar rota sem selecionar motorista', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_rotas');
    await page.waitForLoadState('networkidle');

    // ── 1. Clica em editar a primeira rota ────────────────────────────────────
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForLoadState('networkidle');

    // ── 2. Preenche o nome da rota ────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('travessa josé xavier ribeiro');

    // ── 3. Preenche e busca o CEP ─────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62900-123');
    await page.getByRole('button', { name: 'Buscar' }).click();

    // ── 4. Aguarda o endereço carregar e seleciona a primeira opção real ───────
    const enderecoSelect = page.getByRole('combobox').first();
    await enderecoSelect.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(1000); // aguarda opções do CEP carregarem
    const primeiroEndereco = await enderecoSelect.locator('option').nth(1).getAttribute('value');
    await enderecoSelect.selectOption(primeiroEndereco ?? '');

    // ── 5. Preenche o ponto de referência ─────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('casa do Emanuel');

    // ── 6. Preenche o horário de saída ────────────────────────────────────────
    await page.locator('input[name="departure_time"]').fill('03:30');

    // ── 7. Aguarda o select de motorista carregar e seleciona a primeira opção ─
    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); // aguarda motoristas carregarem via API
    const primeiroMotorista = await motoristaSelect.locator('option').nth(0).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    // ── 8. Salva as alterações ────────────────────────────────────────────────
    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    // ── 9. Verifica se voltou para a lista ────────────────────────────────────
    await expect(page).toHaveURL(/editRota/, { timeout: 15000 });
});


test('não deve editar rota sem selecionar escala', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_rotas');
    await page.waitForLoadState('networkidle');

    // ── 1. Clica em editar a primeira rota ────────────────────────────────────
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForLoadState('networkidle');

    // ── 2. Preenche o nome da rota ────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill('travessa josé xavier ribeiro');

    // ── 3. Preenche e busca o CEP ─────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62900-123');
    await page.getByRole('button', { name: 'Buscar' }).click();

    // ── 4. Aguarda o endereço carregar e seleciona a primeira opção real ───────
    const enderecoSelect = page.getByRole('combobox').first();
    await enderecoSelect.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(1000); // aguarda opções do CEP carregarem
    const primeiroEndereco = await enderecoSelect.locator('option').nth(1).getAttribute('value');
    await enderecoSelect.selectOption(primeiroEndereco ?? '');

    // ── 5. Preenche o ponto de referência ─────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('casa do Emanuel');

    // ── 6. Preenche o horário de saída ────────────────────────────────────────
    await page.locator('input[name="departure_time"]').fill('03:30');

    // ── 7. Aguarda o select de motorista carregar e seleciona a primeira opção ─
    const motoristaSelect = page.locator('select[name="driver_id"]');
    await motoristaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); // aguarda motoristas carregarem via API
    const primeiroMotorista = await motoristaSelect.locator('option').nth(1).getAttribute('value');
    await motoristaSelect.selectOption(primeiroMotorista ?? '');

    const escolaSelect = page.locator('select[name="driver_id"]');
    await escolaSelect.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000); // aguarda motoristas carregarem via API
    const primeiraEscola = await escolaSelect.locator('option').nth(0).getAttribute('value');
    await escolaSelect.selectOption(primeiraEscola ?? '');
    // ── 8. Salva as alterações ────────────────────────────────────────────────
    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    // ── 9. Verifica se voltou para a lista ────────────────────────────────────
    await expect(page).toHaveURL(/editRota/, { timeout: 15000 });
});