import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';

const baseURL = process.env.STORYBOOK_URL || 'http://localhost:6006';
const expectedBody = 'Dear ${user.first_name},\n\nYou are receiving this email from the Zoho CRM Usage Limit Notification Configurator.\n\nThe usage of ${feature.name} has ${trigger.condition} the configured limit of ${configured.value} over the last ${time.period}.\n\nPlease review the usage details and take the necessary action, if required.\n\nRegards,\nZoho CRM Team';

async function serializedBody(editor) {
  return editor.evaluate(root => {
    const copy = root.cloneNode(true);
    copy.querySelectorAll('.mergefield-token').forEach(chip => chip.replaceWith(document.createTextNode(`\${${chip.dataset.value}}`)));
    copy.style.opacity = '0';
    copy.style.position = 'fixed';
    copy.style.whiteSpace = 'pre-wrap';
    document.body.append(copy);
    const text = copy.innerText.replace(/\u200b/g, '');
    copy.remove();
    return text;
  });
}

for (const variant of ['create-notification', 'add-external-apps']) {
  test(`${variant}: completed Edit protection, criteria lifecycle and rich-text email content`, { timeout: 60000 }, async () => {
    const browser = await chromium.launch({ args: ['--no-sandbox'] });
    try {
      const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
      await page.goto(`${baseURL}/iframe.html?id=work-items-usage-limit-notification--${variant}&viewMode=story`);
      const completedName = page.getByRole('button', { name: 'File storage nearly full', exact: true });
      await completedName.click();
      assert.equal(await page.getByRole('textbox', { name: 'Notification Name' }).count(), 0);
      await completedName.locator('xpath=ancestor::tr').getByRole('button', { name: /^More options for / }).click();
      assert.equal(await page.getByRole('option', { name: 'Edit', exact: true }).getAttribute('aria-disabled'), 'true');
      assert.notEqual(await page.getByRole('option', { name: 'Clone', exact: true }).getAttribute('aria-disabled'), 'true');
      await page.locator('.dropdown-backdrop').click({ position: { x: 100, y: 100 } });
      await page.getByRole('button', { name: 'Create Notification', exact: true }).click();
      await page.getByRole('textbox', { name: 'Notification Name' }).fill('Usage criteria regression');
      assert.equal(await page.getByRole('button', { name: 'Add Criteria', exact: true }).count(), 0);
      await page.getByRole('button', { name: 'Feature', exact: true }).click();
      await page.getByRole('option', { name: 'API', exact: true }).click();
      await page.getByRole('button', { name: 'Add Criteria', exact: true }).click();
      const criteria = page.getByRole('region', { name: 'Criteria Filter', exact: true });
      await criteria.getByRole('heading', { name: 'Criteria Filter', exact: true }).waitFor();
      assert.equal(await page.getByRole('button', { name: 'Add Criteria', exact: true }).count(), 0);
      const panelStyle = await criteria.evaluate(e => {
        const style = getComputedStyle(e);
        return {
          background: style.backgroundColor,
          borderColor: style.borderTopColor,
          borderStyle: style.borderTopStyle,
          borderWidth: style.borderTopWidth,
        };
      });
      assert.deepEqual(panelStyle, {
        background: 'rgb(247, 248, 251)',
        borderColor: 'rgb(220, 219, 238)',
        borderStyle: 'solid',
        borderWidth: '1px',
      });
      const panelSpacing = await criteria.evaluate(panel => {
        const bounds = panel.getBoundingClientRect();
        const style = getComputedStyle(panel);
        const fields = panel.querySelector('.criteria-builder-fields');
        const contentRight = Math.max(...Array.from(fields.children, field => field.getBoundingClientRect().right));
        return {
          trailingSpace: bounds.right - contentRight,
          paddingAndBorder: parseFloat(style.paddingRight) + parseFloat(style.borderRightWidth),
          fits: panel.scrollWidth <= panel.clientWidth,
        };
      });
      assert.ok(Math.abs(panelSpacing.trailingSpace - panelSpacing.paddingAndBorder) <= 1,
        'Criteria panel should hug its fields without extra right-side space');
      assert.equal(panelSpacing.fits, true, 'Criteria fields should fit inside the panel');
      const remove = criteria.getByRole('button', { name: 'Remove criteria filter' });
      assert.equal(await remove.evaluate(e => getComputedStyle(e).color), 'rgb(255, 93, 90)');
      await remove.hover();
      assert.match(await remove.evaluate(e => getComputedStyle(e).textDecorationLine), /underline/);
      await criteria.locator('.dropdown-trigger').first().click();
      await page.getByRole('option', { name: 'Free Limit', exact: true }).click();
      await criteria.locator('input').fill('100');
      const bounds = await criteria.boundingBox();
      const modalBounds = await page.locator('.usage-notification-modal').boundingBox();
      assert.ok(bounds.x >= modalBounds.x && bounds.x + bounds.width <= modalBounds.x + modalBounds.width);
      await page.getByRole('button', { name: 'Edit email template', exact: true }).click();
      const editor = page.getByRole('textbox', { name: 'Email template body', exact: true });
      await editor.waitFor();
      assert.equal(await serializedBody(editor), expectedBody);
      assert.equal(await editor.locator('.mergefield-token').count(), 5);
      assert.equal(await editor.locator('.mergefield-token[contenteditable="false"]').count(), 5);
      assert.equal(await editor.getAttribute('contenteditable'), 'true');
      await page.locator('.record-auth-template-modal .rte-toolbar').waitFor();
      const spacing = await editor.locator('.mergefield-token').first().evaluate(chip => {
        const style = getComputedStyle(chip);
        return [style.marginTop, style.marginBottom];
      });
      assert.deepEqual(spacing, ['1px', '1px']);
      // Replace an existing chip through the shared searchable popup.
      await editor.locator('.mergefield-token[data-value="user.first_name"]').click();
      const fieldSearch = page.getByRole('textbox', { name: 'Search fields', exact: true });
      const replacementWidth = await page.locator('.mergefield-popup').evaluate(panel => {
        if (panel.scrollWidth > panel.clientWidth) throw new Error('Merge-field popup overflows');
        return panel.getBoundingClientRect().width;
      });
      assert.ok(replacementWidth < 360, 'Replacement popup should fit its content, not a fixed 360px width');
      await fieldSearch.fill('feature');
      await page.locator('.mergefield-popup-list [role="option"]').first().click();
      assert.equal(await editor.locator('.mergefield-token[data-value="user.first_name"]').count(), 0);
      assert.equal(await editor.locator('.mergefield-token[data-value="feature.name"]').count(), 2);
      assert.equal(await serializedBody(editor), expectedBody.replace('${user.first_name}', '${feature.name}'));
      await page.getByRole('button', { name: 'Reset to default' }).click();
      // Typing # filters the same popup; keyboard selection inserts a chip.
      await editor.focus();
      await editor.evaluate(root => {
        const range = document.createRange();
        range.selectNodeContents(root);
        range.collapse(false);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      });
      await page.keyboard.type(' #feature');
      await page.locator('.mergefield-popup-list [role="option"]').first().waitFor();
      const insertWidth = await page.locator('.mergefield-popup').evaluate(panel => panel.getBoundingClientRect().width);
      assert.ok(insertWidth < replacementWidth, 'Filtered insertion popup should shrink to fit its shorter content');
      await page.keyboard.press('Enter');
      assert.equal(await editor.locator('.mergefield-token').count(), 6);
      assert.equal(await serializedBody(editor), `${expectedBody} ${'${feature.name}'}`);
      await page.locator('.record-auth-template-modal').getByRole('button', { name: 'Save', exact: true }).click();
      await page.getByRole('button', { name: 'Preview email template', exact: true }).click();
      assert.equal(await page.getByRole('region', { name: 'Email template preview', exact: true }).innerText(), `${expectedBody} ${'${feature.name}'}`);
      await page.getByRole('button', { name: 'Close preview' }).click();
      await page.getByRole('button', { name: 'Edit email template', exact: true }).click();
      assert.equal(await editor.locator('.mergefield-token').count(), 6);
      // Replacement also supports keyboard filtering/selection and Escape.
      await editor.locator('.mergefield-token[data-value="user.first_name"]').click();
      await fieldSearch.fill('time');
      await fieldSearch.press('Enter');
      assert.equal(await editor.locator('.mergefield-token[data-value="time.period"]').count(), 2);
      await editor.locator('.mergefield-token').first().click();
      await fieldSearch.press('Escape');
      assert.equal(await page.locator('.mergefield-popup').count(), 0);
      await page.getByRole('button', { name: 'Reset to default' }).click();
      await editor.focus();
      await editor.evaluate(root => {
        const range = document.createRange();
        range.selectNodeContents(root);
        range.collapse(false);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      });
      await page.keyboard.type(' Updated');
      await page.locator('.record-auth-template-modal').getByRole('button', { name: 'Save', exact: true }).click();
      await page.getByRole('button', { name: 'Preview email template', exact: true }).click();
      const preview = page.getByRole('region', { name: 'Email template preview', exact: true });
      await preview.waitFor();
      assert.notEqual(await preview.getAttribute('contenteditable'), 'true');
      assert.equal(await serializedBody(preview), `${expectedBody} Updated`);
      assert.equal(await preview.locator('.mergefield-token').count(), 0);
      await page.getByRole('button', { name: 'Close preview' }).click();
      await page.getByRole('button', { name: 'Save', exact: true }).click();
      const savedName = page.getByRole('button', { name: 'Usage criteria regression', exact: true });
      await savedName.waitFor();
      await savedName.click();
      await criteria.waitFor();
      assert.equal(await criteria.locator('input').inputValue(), '100');
      await page.getByRole('button', { name: 'Edit email template', exact: true }).click();
      await editor.waitFor();
      assert.equal(await serializedBody(editor), `${expectedBody} Updated`);
      await page.getByRole('button', { name: 'Reset to default' }).click();
      assert.equal(await serializedBody(editor), expectedBody);
      await editor.locator('.mergefield-token[data-value="user.first_name"]').hover();
      await editor.getByRole('button', { name: 'Remove user.first_name', exact: true }).click();
      assert.equal(await editor.locator('.mergefield-token').count(), 4);
      await page.locator('.record-auth-template-modal').getByRole('button', { name: 'Save', exact: true }).click();
      await page.getByRole('button', { name: 'Edit email template', exact: true }).click();
      assert.equal(await serializedBody(editor), expectedBody.replace('${user.first_name}', ''));
      await page.getByRole('button', { name: 'Reset to default' }).click();
      assert.equal(await editor.locator('.mergefield-token').count(), 5);
      await page.locator('.record-auth-template-modal').getByRole('button', { name: 'Save', exact: true }).click();
      await remove.click();
      await page.getByRole('button', { name: 'Add Criteria', exact: true }).waitFor();
      assert.equal(await criteria.count(), 0);
      await page.getByRole('button', { name: 'Save', exact: true }).click();
      await savedName.click();
      await page.getByRole('button', { name: 'Add Criteria', exact: true }).waitFor();
      assert.equal(await criteria.count(), 0, 'Removed criteria must not return after saving');
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  });
}
