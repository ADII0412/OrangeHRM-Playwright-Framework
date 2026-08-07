import { test, expect } from "../fixtures/pageFixture";
import loginData from '../test-data/loginModuleData.json'

test.beforeEach(async ({ page }) => {
    console.log("Before goto");
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log("After goto");
});

test.describe("Authentication", () => {

    test('Verify user is redirected to dashboard on valid login with correct credentials', async ({ page, loginPage }) => {
        const dashboard = await loginPage.login(loginData.valid_username, loginData.valid_password);
        await expect(page).toHaveURL(/dashboard/);
        await expect(dashboard.header.pageTitle).toBeVisible();

    });

    test('Verify error message is displayed for invalid username', async ({ page, loginPage }) => {
        await loginPage.login(loginData.invalid_username, loginData.valid_password);
        await expect(loginPage.errorMessage).toHaveText(loginData.invalid_credential_text);
        await expect(page).toHaveURL(/login/);
    });

    test('Verify error message is displayed for invalid password', async ({ page, loginPage }) => {
        await loginPage.login(loginData.valid_username, loginData.invalid_password);
        await expect(loginPage.errorMessage).toHaveText(loginData.invalid_credential_text);
        await expect(page).toHaveURL(/login/);
    });

    test('Verify generic error message is shown when both username and password are invalid', async ({ page, loginPage }) => {
        await loginPage.login(loginData.invalid_username, loginData.invalid_password);
        await expect(loginPage.errorMessage).toHaveText(loginData.invalid_credential_text);
        await expect(page).toHaveURL(/login/);
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
    });
});

test.describe('Field Validation', () => {

    test('Verify required field validation is shown when username field is empty', async({ loginPage }) => {
        await loginPage.login('', loginData.valid_password);
        await expect(loginPage.requiredFieldErrors).toBeVisible();
        await expect(loginPage.requiredFieldErrors).toHaveText(loginData.field_required_text);
        await expect(loginPage.requiredFieldErrors).toHaveCount(1);
    })

    test('Verify required field validation is shown when password field is empty', async({ loginPage }) => {
        await loginPage.login(loginData.valid_username, '');
        await expect(loginPage.requiredFieldErrors).toBeVisible();
        await expect(loginPage.requiredFieldErrors).toHaveText(loginData.field_required_text);
        await expect(loginPage.requiredFieldErrors).toHaveCount(1);
    })

    test('Verify required field validation is shown when both username and password fields are empty', async({ loginPage }) => {
        await loginPage.login('', '');
        await expect(loginPage.requiredFieldErrors.nth(0)).toBeVisible();
        await expect(loginPage.requiredFieldErrors.nth(0)).toHaveText(loginData.field_required_text);

        await expect(loginPage.requiredFieldErrors.nth(1)).toBeVisible();
        await expect(loginPage.requiredFieldErrors.nth(1)).toHaveText(loginData.field_required_text);
        await expect(loginPage.requiredFieldErrors).toHaveCount(2);
    })

    test('Verify username field trims trailing whitespace', async({ page, loginPage }) => {
        await loginPage.login(`${loginData.valid_username}   ` , loginData.valid_password);
        await expect(page).toHaveURL(/dashboard/);
    })

    test('Verify password field masks entered characters', async({ loginPage }) => {
        await loginPage.passwordInput.fill(loginData.valid_password);
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    })

});

test.describe('Forgot Password', () => {

    test.beforeEach(async ({ page, loginPage }) => {
        await loginPage.clickForgotPassword();
        await expect(page).toHaveURL(/requestPasswordResetCode/);
    });

    test('Verify Forgot Password link navigates to Reset Password page', async({ resetPasswordPage }) => {
        await expect(resetPasswordPage.usernameInput).toBeVisible();
        await expect(resetPasswordPage.cancelButton).toBeVisible();
        await expect(resetPasswordPage.resetPasswordButton).toBeVisible();
    })

    test('Verify Required validation message is displayed when Username is empty', async({ resetPasswordPage }) => {
        await expect(resetPasswordPage.usernameInput).toBeVisible();
        await resetPasswordPage.submitResetRequest();
        await expect(resetPasswordPage.requiredFieldText).toBeVisible();
    })

    test('Verify Cancel button navigates back to Login page', async({ resetPasswordPage, page }) => {
        await expect(resetPasswordPage.cancelButton).toBeVisible();
        const login = await resetPasswordPage.clickCancel();
        await expect(page).toHaveURL(/login/);
        await expect(login.usernameInput).toBeVisible();
        await expect(login.passwordInput).toBeVisible();
    })

    test('Verify confirmation message is displayed after submitting a password reset request', async({ resetPasswordPage }) => {
        await resetPasswordPage.requestPasswordReset(loginData.reset_password_username);
        await expect(resetPasswordPage.successMessage).toBeVisible();
        await expect(resetPasswordPage.successMessage).toHaveText(loginData.reset_password_confirmation_message);
    })
})

test.describe('Session Management', () => {

    test.beforeEach(async({ loginPage }) => {
        const dashboard = await loginPage.login(loginData.valid_username, loginData.valid_password);
        await expect(dashboard.header.pageTitle).toHaveText(loginData.dashboard_title);
    })

    test('Verify user session persists after page refresh', async ({ page, dashboardPage }) => {
        await page.reload();
        await expect(page).toHaveURL(/dashboard/);
        await expect(dashboardPage.header.pageTitle).toHaveText(loginData.dashboard_title)
        await expect(dashboardPage.header.userDropdownMenu).toBeVisible();
    });

    test('Verify user is redirected to login page on logout', async ({ dashboardPage, page }) => {
        await dashboardPage.header.logout();
        await expect(page).toHaveURL(/login/);
        await expect(dashboardPage.header.userDropdownMenu).not.toBeVisible();
    });

    test('Verify unauthenticated access to a protected URL redirects to login page', async ({ loginPage, dashboardPage, page }) => {
        await dashboardPage.header.logout();
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
        await expect(page).toHaveURL(/login/);
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
    });

});

test.describe('Security', () => {

    test('Verify SQL injection and script input in login fields are safely rejected', async ({ page, loginPage }) => {
        await loginPage.login("' OR 1=1 --","<script>alert('test')</script>");
        await expect(loginPage.errorMessage).toHaveText(loginData.invalid_credential_text);
        await expect(page).toHaveURL(/login/);
    });

    test('Verify password field does not reveal entered characters after page refresh', async ({ page, loginPage }) => {
        await loginPage.usernameInput.fill(loginData.valid_username);
        await loginPage.passwordInput.fill(loginData.valid_password);
        await page.reload();
        await expect(loginPage.passwordInput).toHaveValue('');
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    });

});