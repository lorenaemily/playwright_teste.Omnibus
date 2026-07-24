import { test, expect } from '@playwright/test';

test('cadastrar rota com dados válidos', async ({ page }) => {
    const timestamp = Date.now();
    const nomeRota = `Rota Teste${timestamp}`;

    await page.goto('http://localhost:3000/cadastro_rota');
    await page.waitForLoadState('networkidle');

    // ── 1. Preenche o nome da rota ────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Ingá' }).fill(nomeRota);

    // ── 2. Busca o CEP ────────────────────────────────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: 58000-' }).fill('62910-000');
    await page.getByRole('button', { name: 'Buscar' }).click();

    // ── 3. Aguarda endereço carregar e seleciona o primeiro ───────────────────
    const selectEndereco = page.getByRole('combobox').first();
    await expect(selectEndereco.locator('option')).toHaveCount(2, { timeout: 10000 });
    await selectEndereco.selectOption({ index: 1 });

    // ── 4. Preenche ponto de referência e horário ─────────────────────────────
    await page.getByRole('textbox', { name: 'Ex: Próximo ao mercado X' }).fill('próximo ao mercado');
    await page.locator('input[name="departure_time"]').fill('12:00');

    // ── 5. Aguarda motorista carregar e seleciona o primeiro ──────────────────
    const selectMotorista = page.locator('select[name="driver_id"]');
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="driver_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await selectMotorista.selectOption({ index: 1 });

    // ── 6. Aguarda escola carregar e seleciona a primeira ─────────────────────
    const selectEscola = page.locator('select[name="school_id"]');
    await page.waitForFunction(() => {
        const sel = document.querySelector('select[name="school_id"]') as HTMLSelectElement | null;
        return sel && sel.options.length > 1;
    }, { timeout: 10000 });
    await selectEscola.selectOption({ index: 1 });

    // ── 7. Cadastra e verifica redirecionamento ───────────────────────────────
    await page.getByRole('button', { name: 'Cadastrar Rota' }).click();
    await page.waitForURL('**/lista_rotas', { timeout: 15000 });

    console.log(`[OK] Rota "${nomeRota}" cadastrada com sucesso.`);
});