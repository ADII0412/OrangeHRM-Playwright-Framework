import {test as baseTest, expect} from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';

type PageFixture = {
    dashboardPage: DashboardPage;
    loginPage: LoginPage;
    pimPage: PIMPage;
    resetPasswordPage: ResetPasswordPage;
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
    },
    pimPage: async({page}, use) =>{
        await use(new PIMPage(page));
    }
})

export {expect};