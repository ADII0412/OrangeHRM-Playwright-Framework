import {test as baseTest, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';
import { DashboardPage } from '../pages/DashboardPage';

type PageFixture = {
    loginPage: LoginPage;
    resetPasswordPage: ResetPasswordPage;
    dashboardPage: DashboardPage;
}

export const test = baseTest.extend<PageFixture>({
    loginPage: async({page}, use) => {
        await use(new LoginPage(page));
    },
    resetPasswordPage: async({page}, use) => {
        await use(new ResetPasswordPage(page));
    },
    dashboardPage: async({page}, use) => {
        await use(new DashboardPage(page));
    }
})

export {expect};