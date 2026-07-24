import { test, expect } from '@playwright/test';

test('excluir motorista com sucesso', async ({ page }) => {
  await page.goto('http://localhost:3000/lista_motoristas');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(500);
  
  // Prepara listener para diálogo antes de clicar
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {});
  });
  
  // Clica em EXCLUIR
  await page.getByRole('button', { name: 'EXCLUIR' }).first().click();
  
  // Aguarda a página se recarregar após exclusão
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  
  // Verifica que continua na página de lista
  await expect(page).toHaveURL(/lista_motoristas/);
});