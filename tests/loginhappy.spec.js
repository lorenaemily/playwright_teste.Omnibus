require('dotenv').config();
const { test, expect } = require('@playwright/test');

test("deve fazer login com sucesso", async ({ page }) => {
    await page.goto("http://localhost:3000/login");

    await page.locator('input[name="email"]').fill(process.env["E-MAIL"]);
    await page.locator('input[name="password"]').fill(process.env.SENHA);


    page.on('dialog', async dialog => {
        console.log("Dialog encontrado:", dialog.message());
        await dialog.dismiss();
    });

    await page.getByRole('button', { name: /entrar/i }).click();
    

    await page.waitForURL(/.*dashboard/, { timeout: 30000 });


    const bodyText = await page.textContent('body');
    console.log("Texto procurado encontrado?", bodyText.includes('Bem-vindo'));

    await expect(page.getByText(/bem-vindo/i)).toBeVisible();
});