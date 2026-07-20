import { Locator, Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";

export class ResetPasswordPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly resetPasswordButton: Locator;
    readonly cancelButton: Locator;
    readonly requiredFieldText: Locator;

    readonly successMessage: Locator;

    constructor(page: Page){
        this.page = page;
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.resetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
        this.cancelButton = page.getByRole('button', { name: 'Cancel' })
        this.requiredFieldText = page.getByText('Required', { exact: true });;
        this.successMessage = page.getByRole('heading', { name: 'Reset Password link sent' });
    }

    async requestPasswordReset(username: string): Promise<void>{
        await this.usernameInput.fill(username);
        await this.resetPasswordButton.click()
    }

    async submitResetRequest() {
        await this.resetPasswordButton.click();
    }

    async clickCancel(): Promise<LoginPage>{
        await this.cancelButton.click();
        return new LoginPage(this.page);
    }
}