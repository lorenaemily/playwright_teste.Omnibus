import { test, expect } from '@playwright/test';

function gerarEmail(): string {
    const numero = Math.floor(Math.random() * 90000) + 10000;
    return `joseeditado${numero}@gmail.com`;
}

test('não deve editar motorista com campos vazios', async ({ page }) => {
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

    await inputs.nth(0).fill('');

    await inputs.nth(1).fill('');

    await inputs.nth(2).fill('');

    await inputs.nth(3).fill('');


    await page.getByRole('button', { name: 'Salvar Alterações' }).click();

    await expect(page).toHaveURL(/editMotorista/, { timeout: 15000 });
});

test('não deve editar motorista com email inválido', async ({ page }) => {

  await page.goto('http://localhost:3000/lista_motoristas');
  await page.getByRole('button', { name: 'EDITAR' }).first().click();
  await page.waitForURL('**/editMotorista**', { timeout: 30000 });

  await page.getByRole('textbox', {
    name: 'Ex: José Bonifácio Sombra'
  }).fill("Jose Bonifácio");

  await page.getByRole('textbox', {
    name: 'Ex: jose@gmail.com'
  }).fill("emailinvalido");

  await page.getByRole('textbox', {
    name: 'Ex: (88) 94002-'
  }).fill("8899123456");

  await page.getByRole('textbox', {
    name: 'Ex: 07234567889'
  }).fill("07234567889");

  await page.getByRole('button', {
    name: 'Salvar Alterações'
  }).click();

  await expect(page).toHaveURL(/editMotorista/, { timeout: 15000 });

});

test('não deve editar motorista com telefone inválido', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_motoristas');
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editMotorista**', { timeout: 30000 });

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('Jose Bonifácio');
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill('00000000000');
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill('07234567889');

    page.on('response', response => {
        if (response.status() >= 200) {
            console.log(`[RESPONSE] ${response.status()} - ${response.url()}`);
        }
    });

    await page.getByRole('button', { name: 'Salvar Alterações' }).click();
    await page.waitForTimeout(3000);

    const urlAtual = page.url();
    console.log(`[URL APÓS EDITAR] ${urlAtual}`);

    expect(urlAtual,
        `FALHA DE VALIDAÇÃO: sistema aceitou telefone inválido e redirecionou — esperado permanecer em editMotorista`
    ).toMatch(/editMotorista/);
});

test('não deve editar motorista com cnh inválida', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_motoristas');
    await page.getByRole('button', { name: 'EDITAR' }).first().click();
    await page.waitForURL('**/editMotorista**', { timeout: 30000 });

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('Jose Bonifácio');
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill('8899123456');
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill('00000000000'); 

    page.on('response', response => {
        if (response.status() >= 200) {
            console.log(`[RESPONSE] ${response.status()} - ${response.url()}`);
        }
    });

    await page.getByRole('button', { name: 'Salvar Alterações' }).click();
    await page.waitForTimeout(3000);

    const urlAtual = page.url();
    console.log(`[URL APÓS EDITAR] ${urlAtual}`);

    expect(urlAtual,
        `FALHA DE VALIDAÇÃO: sistema aceitou CNH inválida e redirecionou — esperado permanecer em editMotorista`
    ).toMatch(/editMotorista/);
});