import { test, expect } from '@playwright/test';

test('não deve cadastrar motorista com campos vazios', async ({ page }) => {

  await page.goto('http://localhost:3000/lista_motoristas');

  await page.getByRole('button', { name: 'Motoristas' }).click();

  await page.getByRole('button', {
    name: 'CADASTRAR MOTORISTA'
  }).click();

  await page.waitForURL('**/cadastro_motorista');

  await page.getByRole('textbox', {
    name: 'Ex: José Bonifácio Sombra'
  }).fill("");

  await page.getByRole('textbox', {
    name: 'Ex: jose@gmail.com'
  }).fill("");

  await page.getByRole('textbox', {
    name: 'Ex: (88) 94002-'
  }).fill("");

  await page.getByRole('textbox', {
    name: 'Ex: 07234567889'
  }).fill("");
  await page.getByRole('textbox', {
    name: 'Mínimo 8 caracteres'
  }).fill('');

  await page.getByRole('textbox', {
    name: 'Digite a senha novamente'
  }).fill('');

  await page.getByRole('button', {
    name: 'Cadastrar'
  }).click();

  await expect(page).toHaveURL(/cadastro_motorista/, { timeout: 15000 });

});


test(' não deve cadastrar motorista com email inválido', async ({ page }) => {

  await page.goto('http://localhost:3000/lista_motoristas');

  await page.getByRole('button', { name: 'Motoristas' }).click();

  await page.getByRole('button', {
    name: 'CADASTRAR MOTORISTA'
  }).click();

  await page.waitForURL('**/cadastro_motorista');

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
  await page.getByRole('textbox', {
    name: 'Mínimo 8 caracteres'
  }).fill('12345678');

  await page.getByRole('textbox', {
    name: 'Digite a senha novamente'
  }).fill('12345678');

  await page.getByRole('button', {
    name: 'Cadastrar'
  }).click();

  await expect(page).toHaveURL(/cadastro_motorista/, { timeout: 15000 });

});

function gerarEmail(): string {
    const numero = Math.floor(Math.random() * 90000) + 10000;
    return `teste${numero}@gmail.com`;
}

test('não deve cadastrar motorista com telefone inválido', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_motoristas');
    await page.getByRole('button', { name: 'CADASTRAR MOTORISTA' }).click();
    await page.waitForURL('**/cadastro_motorista');

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('Jose Bonifácio');
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill('00000000000');
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill('07234567889');
    await page.getByRole('textbox', { name: 'Mínimo 8 caracteres' }).fill('12345678');
    await page.getByRole('textbox', { name: 'Digite a senha novamente' }).fill('12345678');

    page.on('response', response => {
        if (response.status() >= 200) {
            console.log(`[RESPONSE] ${response.status()} - ${response.url()}`);
        }
    });

    await page.getByRole('button', { name: 'Cadastrar' }).click();
    await page.waitForTimeout(3000);

    const urlAtual = page.url();
    console.log(`[URL APÓS CADASTRAR] ${urlAtual}`);

    expect(urlAtual,
        `FALHA DE VALIDAÇÃO: sistema aceitou telefone inválido e redirecionou — esperado permanecer em cadastro_motorista`
    ).toMatch(/cadastro_motorista/);
});

test('não deve cadastrar motorista com cnh inválida', async ({ page }) => {
    await page.goto('http://localhost:3000/lista_motoristas');
    await page.getByRole('button', { name: 'CADASTRAR MOTORISTA' }).click();
    await page.waitForURL('**/cadastro_motorista');

    await page.getByRole('textbox', { name: 'Ex: José Bonifácio Sombra' }).fill('Jose Bonifácio');
    await page.getByRole('textbox', { name: 'Ex: jose@gmail.com' }).fill(gerarEmail());
    await page.getByRole('textbox', { name: 'Ex: (88) 94002-' }).fill('8899123456');
    await page.getByRole('textbox', { name: 'Ex: 07234567889' }).fill('00000000000'); 
    await page.getByRole('textbox', { name: 'Mínimo 8 caracteres' }).fill('12345678');
    await page.getByRole('textbox', { name: 'Digite a senha novamente' }).fill('12345678');

    page.on('response', response => {
        if (response.status() >= 200) {
            console.log(`[RESPONSE] ${response.status()} - ${response.url()}`);
        }
    });

    await page.getByRole('button', { name: 'Cadastrar' }).click();
    await page.waitForTimeout(3000);

    const urlAtual = page.url();
    console.log(`[URL APÓS CADASTRAR] ${urlAtual}`);

    expect(urlAtual,
        `FALHA DE VALIDAÇÃO: sistema aceitou CNH inválida e redirecionou — esperado permanecer em cadastro_motorista`
    ).toMatch(/cadastro_motorista/);
});