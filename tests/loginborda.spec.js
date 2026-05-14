require('dotenv').config();
const { test, expect } = require('@playwright/test');

// Utilitários de geração de payloads
const generateString = (char, length) => char.repeat(length);
const generateUnicode = (length) => '𝓐'.repeat(length); // caractere multi-byte
const generateSQLi = (length) => `' OR '1'='1` + 'A'.repeat(length);
const generateXSS = (length) => `<script>alert(1)</script>` + 'A'.repeat(length);

const ATTACK_PAYLOADS = [
    {
        name: "Email com 10.000 caracteres (overflow básico)",
        email: generateString('a', 9990) + '@test.com',
        password: 'ValidPass123!',
    },
    {
        name: "Senha com 100.000 caracteres (DoS via hash bcrypt)",
        email: 'attacker@test.com',
        password: generateString('A', 100_000), 
    },
    {
        name: "Email com caracteres Unicode multi-byte (bypass de limite por byte)",
        email: generateUnicode(500) + '@evil.com',
        password: 'ValidPass123!',
    },
    {
        name: "Email com payload SQLi longo",
        email: generateSQLi(5000),
        password: 'ValidPass123!',
    },
    {
        name: "Senha com payload XSS longo",
        email: 'attacker@test.com',
        password: generateXSS(5000),
    },
    {
        name: "Ambos os campos no limite máximo simultâneo",
        email: generateString('x', 254) + '@a.io', 
        password: generateString('P', 72),          
    },
    {
        name: "Campos com apenas espaços em branco (bypass de validação front-end)",
        email: generateString(' ', 5000),
        password: generateString(' ', 5000),
    },
    {
        name: "Null bytes embutidos no campo",
        email: 'attacker\x00@test.com' + generateString('a', 200),
        password: 'Valid\x00Pass' + generateString('b', 200),
    },
];

for (const payload of ATTACK_PAYLOADS) {
    test(`[INVASOR] ${payload.name}`, async ({ page }) => {
        await page.goto('http://localhost:3000/login');

        const emailInput    = page.locator('input[name="email"]');
        const passwordInput = page.locator('input[name="password"]');
        const submitButton  = page.getByRole('button', { name: /entrar/i });

        // Intercepta e loga respostas da API de autenticação
        page.on('response', async (response) => {
            if (response.url().includes('/login') || response.url().includes('/auth')) {
                console.log(`[RESPONSE] Status: ${response.status()} | URL: ${response.url()}`);
                try {
                    const body = await response.text();
                    console.log(`[RESPONSE BODY] ${body.substring(0, 300)}`);
                } catch (_) {}
            }
        });

        // Captura erros de JS na página (ex: crash por payload longo)
        page.on('pageerror', (err) => {
            console.warn(`[PAGE ERROR] ${err.message}`);
        });

        // Captura diálogos (alert/confirm/prompt)
        page.on('dialog', async (dialog) => {
            console.warn(`[DIALOG] Tipo: ${dialog.type()} | Mensagem: ${dialog.message()}`);
            await dialog.dismiss();
        });

        // Preenche os campos diretamente via evaluate para bypassar limites do front-end
        await emailInput.focus();
        await page.evaluate(
            ({ selector, value }) => {
                const el = document.querySelector(selector);
                const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                nativeInputValueSetter.call(el, value);
                el.dispatchEvent(new Event('input', { bubbles: true }));
                el.dispatchEvent(new Event('change', { bubbles: true }));
            },
            { selector: 'input[name="email"]', value: payload.email }
        );

        await passwordInput.focus();
        await page.evaluate(
            ({ selector, value }) => {
                const el = document.querySelector(selector);
                const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                nativeInputValueSetter.call(el, value);
                el.dispatchEvent(new Event('input', { bubbles: true }));
                el.dispatchEvent(new Event('change', { bubbles: true }));
            },
            { selector: 'input[name="password"]', value: payload.password }
        );

        await submitButton.click();

        // O teste verifica que o servidor NÃO aceita os payloads maliciosos
        // nem trava (timeout), nem retorna 500, nem faz login indevido
        try {
            await page.waitForURL(/.*dashboard/, { timeout: 8000 });

            // Se chegou aqui, o login foi aceito — isso é uma FALHA de segurança
            console.error(`[VULNERABILIDADE] Login aceito com payload: ${payload.name}`);
            expect(false, `FALHA DE SEGURANÇA: login aceito com "${payload.name}"`).toBe(true);

        } catch {
            // Comportamento esperado: não redirecionar para o dashboard
            // Verifica se há mensagem de erro ou se o servidor retornou resposta controlada
            const currentUrl = page.url();
            console.log(`[OK] Não redirecionado. URL atual: ${currentUrl}`);
            expect(currentUrl).not.toMatch(/dashboard/);

            // Verifica se a página ainda está responsiva (não crashou)
            const bodyText = await page.textContent('body').catch(() => '');
            expect(bodyText.length).toBeGreaterThan(0);

            // Verifica se não há stack trace exposto (information disclosure)
            expect(bodyText).not.toMatch(/at Object\.<anonymous>/);
            expect(bodyText).not.toMatch(/SyntaxError|ReferenceError|TypeError/);
        }
    });
}