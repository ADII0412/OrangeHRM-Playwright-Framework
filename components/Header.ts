import {Page, Locator} from '@playwright/test';

export default class Header {
    readonly page: Page;
    readonly userDropdownMenu: Locator;
    readonly logoutLink: Locator;
    readonly aboutLink: Locator
    readonly supportLink: Locator
    readonly changePasswordLink: Locator

    constructor(page: Page){
        this.page = page;
        this.userDropdownMenu = page.locator('.oxd-userdropdown');
        this.aboutLink = page.getByRole('menuitem', { name: 'About' });
        this.supportLink = page.getByRole('menuitem', { name: 'Support' });
        this.changePasswordLink = page.getByRole('menuitem', { name: 'Change Password' });
        this.logoutLink = page.getByRole('menuitem', { name: 'Logout' });
    }

    /**
     * Opens the user menu, logs out the current user,
     * and returns a LoginPage instance.
     *
     * @returns LoginPage
     */
    async logout(): Promise<void>{
        await this.userDropdownMenu.click();
        await this.logoutLink.click();
    }
}