import {Page, Locator} from '@playwright/test' 
import { ResetPasswordPage } from './ResetPasswordPage';
import { DashboardPage } from './DashboardPage';

export class LoginPage{
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator;
    readonly errorMessage: Locator;
    readonly requiredFieldErrors: Locator;

    constructor(page: Page){
        this.page = page;
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.forgotPasswordLink = page.getByText('Forgot your password?');
        this.errorMessage = page.getByText('Invalid credentials');
        this.requiredFieldErrors = page.locator('.oxd-input-group__message');
    }

    async login(username: string, password: string): Promise<DashboardPage>{
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        return new DashboardPage(this.page);
    }

    async clickForgotPassword(): Promise<ResetPasswordPage>{
        await this.forgotPasswordLink.click();
        return new ResetPasswordPage(this.page);
    }
}