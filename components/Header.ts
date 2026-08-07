import {Page, Locator} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export default class Header {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly userDropdownMenu: Locator;
    readonly logoutLink: Locator;
    readonly aboutLink: Locator
    readonly supportLink: Locator
    readonly changePasswordLink: Locator

    constructor(page: Page){
        this.page = page;
        this.userDropdownMenu = page.locator('.oxd-userdropdown');
        this.pageTitle = page.locator('.oxd-topbar-header-breadcrumb');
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
    async logout(): Promise<LoginPage>{
        await this.userDropdownMenu.click();
        await this.logoutLink.click();
        return new LoginPage(this.page)
    }
}