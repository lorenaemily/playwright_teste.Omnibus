import { test, expect } from '@playwright/test';

test('cadastrar motorista com dados válidos', async ({ page }) => {

  const timestamp = Date.now();

  const email = `joe${timestamp}@gmail.com`;

  const telefone = `(88) 98765-${String(timestamp).slice(-4)}`;

  const cnh = `1234569${String(timestamp).slice(-1)}0`;


  await page.goto('http://localhost:3000/lista_motoristas');

  await page.getByRole('button', { name: 'Motoristas' }).click();

  await page.getByRole('button', {
    name: 'CADASTRAR MOTORISTA'
  }).click();

  await page.waitForURL('**/cadastro_motorista');

  await page.getByRole('textbox', {
    name: 'Ex: José Bonifácio Sombra'
  }).fill(`jose bonifácio ${timestamp}`);

  await page.getByRole('textbox', {
    name: 'Ex: jose@gmail.com'
  }).fill(email);

  await page.getByRole('textbox', {
    name: 'Ex: (88) 94002-'
  }).fill(telefone);

  await page.getByRole('textbox', {
    name: 'Ex: 07234567889'
  }).fill(cnh);

  await page.getByRole('textbox', {
    name: 'Mínimo 8 caracteres'
  }).fill('12345678');

  await page.getByRole('textbox', {
    name: 'Digite a senha novamente'
  }).fill('12345678');

  await page.getByRole('button', {
    name: 'Cadastrar'
  }).click();

  await expect(page).toHaveURL(/lista_motoristas/);

});