import { test, expect } from '@playwright/test';

test('excluir ônibus com sucesso', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_onibus');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    const totalAntes = await page.getByRole('button', { name: 'EXCLUIR' }).count();
    console.log(`[ANTES] Total de ônibus: ${totalAntes}`);

    page.once('dialog', dialog => {
        console.log(`[DIALOG] Mensagem: ${dialog.message()}`);
        dialog.accept().catch(() => {});
    });

    await page.getByRole('button', { name: 'EXCLUIR' }).first().click();

    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    await expect(page).toHaveURL(/lista_onibus/);

    const totalDepois = await page.getByRole('button', { name: 'EXCLUIR' }).count();
    console.log(`[DEPOIS] Total de ônibus: ${totalDepois}`);
    expect(totalDepois).toBe(totalAntes - 1);

});