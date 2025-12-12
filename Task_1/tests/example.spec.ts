import { test, expect } from '@playwright/test';
/*
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

*/

test('login_testClicks', async ({ page }) => {
  await page.goto('https://nebula-test-lab-lv1.vercel.app/');
  await expect(page.getByText('Username')).toBeVisible();
  await page.getByText('Password').click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('trainer');
  await page.getByRole('textbox', { name: 'Password 👁️' }).click();
  await page.getByRole('textbox', { name: 'Password 👁️' }).click();
  await page.getByRole('textbox', { name: 'Password 👁️' }).fill('selenium123');
  await page.getByRole('button', { name: '👁️' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#site-title')).toContainText('Nebula TestLab');
  await expect(page.getByRole('region', { name: ') Clicking' })).toBeVisible();
  await expect(page.locator('#click-title')).toContainText('2) Clicking');
  await page.getByTestId('btn-increment').click();
  await expect(page.locator('#click-count')).toContainText('Count: 1');
  await page.getByTestId('btn-increment').click();
  await expect(page.locator('#click-count')).toContainText('Count: 2');
});


test('invalid_login', async ({ page }) => {
  await page.goto('https://nebula-test-lab-lv1.vercel.app/#home');
  await expect(page.getByText('Nebula TestLabPlease login to')).toBeVisible();
  await expect(page.locator('#login-form')).toContainText('Username');
  await page.getByText('Password').click();
  await expect(page.locator('#login-form')).toContainText('Password');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password 👁️' }).click();
  await page.getByRole('textbox', { name: 'Password 👁️' }).fill('selenium123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.locator('#login-error')).toContainText('Invalid credentials');
});




test('keyboard_actions', async ({ page }) => {
  await page.goto('https://nebula-test-lab-lv1.vercel.app/');
  await expect(page.getByText('Username')).toBeVisible();
  await page.getByText('Password').click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('trainer');
  await page.getByRole('textbox', { name: 'Password 👁️' }).click();
  await page.getByRole('textbox', { name: 'Password 👁️' }).click();
  await page.getByRole('textbox', { name: 'Password 👁️' }).fill('selenium123');
  await page.getByRole('button', { name: '👁️' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('link', { name: '10 Keyboard Actions Typing,' })).toBeVisible();
  await page.getByRole('link', { name: '10 Keyboard Actions Typing,' }).click();
  await expect(page.getByRole('region', { name: '10) Keyboard Actions (Typing' })).toBeVisible();
  await expect(page.locator('#keyboard-title')).toContainText('10) Keyboard Actions (Typing, Shortcuts, Enter, Tab)');
  await expect(page.getByRole('textbox', { name: 'Type here and press keys' })).toBeEmpty();
  await expect(page.locator('#last-key')).toContainText('Last key: (none yet)');
  await expect(page.locator('#key-sequence')).toContainText('Last 10 keys: (none yet)');
  await page.getByRole('textbox', { name: 'Type here and press keys' }).click();
  await page.getByRole('textbox', { name: 'Type here and press keys' }).click();
  await page.getByRole('textbox', { name: 'Type here and press keys' }).fill('The quick brown fox jumps over 13 lazy dogs (and two cats!) at 4:56 A.M. on 12/25/2025. Is everything $100% functional? (#&@%^*~)');
  await expect(page.locator('#last-key')).toContainText('Last key: )');
});



test('test_test', async ({ page }) => {
  await page.goto('https://nebula-test-lab-lv1.vercel.app/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('trainer');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password 👁️' }).fill('selenium123');
  await page.getByRole('textbox', { name: 'Password 👁️' }).press('Enter');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: '10 Keyboard Actions Typing,' }).click();
  await page.getByRole('textbox', { name: 'Type here and press keys' }).click();
  await page.getByRole('textbox', { name: 'Type here and press keys' }).pressSequentially('Is everything $100%functional? (#&@%^*`~)');
  await expect(page.locator('#last-key')).toContainText('Last key: )');
  await expect(page.locator('#key-sequence')).toContainText('Last 10 keys: Shift | ^ | Shift | * | ` | Shift | ~ | Shift | )');
});

test('scrolling', async ({ page }) => {
  await page.goto('https://nebula-test-lab-lv1.vercel.app/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('trainer');
  await page.getByRole('textbox', { name: 'Password 👁️' }).click();
  await page.getByRole('textbox', { name: 'Password 👁️' }).fill('selenium123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('region', { name: 'Practice Menu' })).toBeVisible();
  await expect(page.getByRole('link', { name: '06 Scrolling Scroll to top/' })).toBeVisible();
  await page.getByRole('link', { name: '06 Scrolling Scroll to top/' }).click();
  await expect(page.getByRole('region', { name: ') Scrolling' })).toBeVisible();
  await expect(page.locator('#scroll-title')).toContainText('6) Scrolling');
  await expect(page.getByText('Scrollable line 60')).toBeVisible();
  await expect(page.locator('#scroll-container')).toContainText('Scrollable line 60');
  await page.getByRole('button', { name: 'Back to top' }).click();
  await expect(page.getByText('Scrollable line 1', { exact: true })).toBeVisible();
  await expect(page.locator('#scroll-container')).toContainText('Scrollable line 1');
});



test('dropdown', async ({ page }) => {
  await page.goto('https://nebula-test-lab-lv1.vercel.app/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('trainer');
  await page.getByRole('textbox', { name: 'Password 👁️' }).click();
  await page.getByRole('textbox', { name: 'Password 👁️' }).fill('');
  await page.getByRole('button', { name: '👁️' }).click();
  await expect(page.locator('#login-form')).toContainText('🙈');
  await page.getByRole('textbox', { name: 'Password 🙈' }).click();
  await page.getByRole('textbox', { name: 'Password 🙈' }).fill('selenium123');
  await expect(page.getByRole('textbox', { name: 'Password 🙈' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password 🙈' })).toHaveValue('selenium123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('link', { name: '09 Drop Down Single, multi &' })).toBeVisible();
  await page.getByRole('link', { name: '09 Drop Down Single, multi &' }).click();
  await expect(page.getByRole('region', { name: ') Drop Down' })).toBeVisible();
  await expect(page.locator('#ddown-title')).toContainText('9) Drop Down');
  await expect(page.getByText('Single selectChromeFirefoxEdge')).toBeVisible();
  await expect(page.getByLabel(') Drop Down')).toContainText('Single select');
  await page.getByLabel('Single selectChromeFirefoxEdge').selectOption('edge');
  await expect(page.getByLabel('Single selectChromeFirefoxEdge')).toHaveValue('edge');
  await expect(page.getByLabel('Single selectChromeFirefoxEdge')).toMatchAriaSnapshot(`
    - combobox "Single select":
      - option "Chrome"
      - option "Firefox"
      - option "Edge" [selected]
    `);
});
