import { test, expect } from '@playwright/test';

function gerarEmail(): string {
    const numero = Math.floor(Math.random() * 90000) + 10000;
    return `joseeditado${numero}@gmail.com`;
}

test('editar motorista com dados válidos', async ({ page }) => {
    const email = gerarEmail();
    console.log(`[EMAIL GERADO] ${email}`);

    await page.goto('http://localhost:3000/lista_motoristas');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editMotorista**', { timeout: 30000 });
    await page.waitForLoadState('networkidle');

    await page.waitForSelector('input', { state: 'visible', timeout: 15000 });

    const inputs = page.locator('input');

    await inputs.nth(0).fill('Jose Bonifácio editado');

    await inputs.nth(1).fill(email);

    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    await expect(page).toHaveURL(/lista_motoristas/, { timeout: 15000 });
});