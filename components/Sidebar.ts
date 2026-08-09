import { Locator, Page } from "@playwright/test";

export default class Sidebar {
    readonly page: Page;
    readonly dashboardLink: Locator;
    readonly adminLink: Locator;
    readonly pimLink: Locator;
    readonly leaveLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
        this.adminLink = page.getByRole('link', { name: 'Admin' });
        this.pimLink = page.getByRole('link', { name: 'PIM' });
        this.leaveLink = page.getByRole('link', { name: 'Leave' });

    }

    async gotoDashboard(): Promise<void> {
        await this.dashboardLink.click();
    }

    async gotoAdmin(): Promise<void> {
        await this.adminLink.click();
    }

    async gotoPIM(): Promise<void> {
        await this.pimLink.click();
        await this.page.waitForURL(/viewEmployeeList/);
    }

    async gotoLeave(): Promise<void> {
        await this.leaveLink.click();
    }

}