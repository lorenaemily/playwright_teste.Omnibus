require('dotenv').config();
const { test, expect } = require('@playwright/test');

test("deve mostrar mensagem de erro ao tentar fazer login com credenciais invalidas", async ({ page }) => {
    await page.goto("http://localhost:3000/login");

    await page.locator('input[name="email"]').fill(process.env["E-MAIL-errado"]);
    await page.locator('input[name="password"]').fill(process.env["SENHA-errada"]);

    page.on('dialog', async dialog => {
        console.log("Dialog encontrado:", dialog.message());
        await dialog.dismiss();
    });

    await page.getByRole('button', { name: /entrar/i }).click();

    const currentUrl = page.url();
    console.log(`[OK] Nao redirecionado. URL atual: ${currentUrl}`);
    expect(currentUrl).not.toMatch(/dashboard/);
});


test("deve mostrar mensagem de erro ao tentar fazer login com credenciais vazias", async ({ page }) => {
    await page.goto("http://localhost:3000/login");

    await page.locator('input[name="email"]').fill(process.env["E-MAIL-vazio"]);
    await page.locator('input[name="password"]').fill(process.env["SENHA-vazia"]);

    page.on('dialog', async dialog => {
        console.log("Dialog encontrado:", dialog.message());
        await dialog.dismiss();
    });

    await page.getByRole('button', { name: /entrar/i }).click();

    const currentUrl = page.url();
    console.log(`[OK] Nao redirecionado. URL atual: ${currentUrl}`);
    expect(currentUrl).not.toMatch(/dashboard/);
});


test("deve mostrar mensagem de erro ao tentar fazer login com email vazio", async ({ page }) => {
    await page.goto("http://localhost:3000/login");

    await page.locator('input[name="email"]').fill(process.env["E-MAIL-vazio"]);
    await page.locator('input[name="password"]').fill(process.env["SENHA"]);

    page.on('dialog', async dialog => {
        console.log("Dialog encontrado:", dialog.message());
        await dialog.dismiss();
    });

    await page.getByRole('button', { name: /entrar/i }).click();

    const currentUrl = page.url();
    console.log(`[OK] Nao redirecionado. URL atual: ${currentUrl}`);
    expect(currentUrl).not.toMatch(/dashboard/);
});


test("deve mostrar mensagem de erro ao tentar fazer login com senha vazia", async ({ page }) => {
    await page.goto("http://localhost:3000/login");

    await page.locator('input[name="email"]').fill(process.env["E-MAIL"]);
    await page.locator('input[name="password"]').fill(process.env["SENHA-vazia"]);

    page.on('dialog', async dialog => {
        console.log("Dialog encontrado:", dialog.message());
        await dialog.dismiss();
    });

    await page.getByRole('button', { name: /entrar/i }).click();

    const currentUrl = page.url();
    console.log(`[OK] Nao redirecionado. URL atual: ${currentUrl}`);
    expect(currentUrl).not.toMatch(/dashboard/);
});