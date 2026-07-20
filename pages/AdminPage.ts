import { Locator, Page } from "@playwright/test";
import BasePage from "./BasePage";

export class AdminPage extends BasePage{

    // Common
    readonly inputGroups: Locator;

    // User Management
    readonly addButton: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly saveButton: Locator;

    readonly userRoleDropdown: Locator;
    readonly employeeNameInput: Locator;
    readonly statusDropdown: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;

    readonly editButton: Locator;
    readonly deleteButton: Locator;
    readonly confirmDeleteButton: Locator;

    // Job Titles
    readonly jobDropdown: Locator;
    readonly jobTitlesOption: Locator;
    readonly jobTitleInput: Locator;
    readonly jobDescriptionInput: Locator;
    readonly noteInput: Locator;

    // Organization
    readonly organizationDropdown: Locator;
    readonly generalInformationOption: Locator;
    readonly locationsOption: Locator;
    readonly editToggle: Locator;
    readonly organizationNameInput: Locator;
    readonly locationNameInput: Locator;
    readonly cityInput: Locator;
    readonly countryDropdown: Locator;

    constructor(page: Page){
        super(page);

        this.inputGroups = page.locator(".oxd-input-group");

        // User Management
        this.addButton = page.getByRole("button", { name: "Add" });
        this.searchButton = page.getByRole("button", { name: "Search" });
        this.resetButton = page.getByRole("button", { name: "Reset" });
        this.saveButton = page.getByRole("button", { name: "Save" });

        this.userRoleDropdown = this.inputGroups.filter({ hasText: "User Role" }).locator(".oxd-select-text");
        this.employeeNameInput = this.inputGroups.filter({ hasText: "Employee Name" }).locator("input");
        this.statusDropdown = this.inputGroups.filter({ hasText: "Status" }).locator(".oxd-select-text");
        this.usernameInput = this.inputGroups.filter({ hasText: "Username" }).locator("input");
        this.passwordInput = this.inputGroups.filter({ hasText: "Password" }).locator("input");
        this.confirmPasswordInput = this.inputGroups.filter({ hasText: "Confirm Password" }).locator("input");

        this.editButton = page.locator("button").filter({ has: page.locator(".bi-pencil-fill") });
        this.deleteButton = page.locator("button").filter({ has: page.locator(".bi-trash") });
        this.confirmDeleteButton = page.getByRole("button", { name: "Yes, Delete" });

        // Job Titles
        this.jobDropdown = page.getByText("Job");
        this.jobTitlesOption = page.getByRole("menuitem", { name: "Job Titles" });

        this.jobTitleInput = this.inputGroups.filter({ hasText: "Job Title" }).locator("input");
        this.jobDescriptionInput = this.inputGroups.filter({ hasText: "Job Description" }).locator("textarea");
        this.noteInput = this.inputGroups.filter({ hasText: "Note" }).locator("textarea");

        // Organization
        this.organizationDropdown = page.getByText("Organization");
        this.generalInformationOption = page.getByRole("menuitem", { name: "General Information" });
        this.locationsOption = page.getByRole("menuitem", { name: "Locations" });

        this.editToggle = page.locator(".oxd-switch-input");
        this.organizationNameInput = this.inputGroups.filter({ hasText: "Organization Name" }).locator("input");
        this.locationNameInput = this.inputGroups.filter({ hasText: "Name" }).locator("input");
        this.cityInput = this.inputGroups.filter({ hasText: "City" }).locator("input");
        this.countryDropdown = this.inputGroups.filter({ hasText: "Country" }).locator(".oxd-select-text");
    }

    // User Management
    async clickAddUser(): Promise<void>{
        await this.addButton.click();
    }

    async createUser(role: string, employeeName: string, status: string, username: string, password: string, confirmPassword: string): Promise<void>{
        await this.userRoleDropdown.click();
        await this.page.getByRole("option", { name: role }).click();
        await this.employeeNameInput.fill(employeeName);
        await this.statusDropdown.click();
        await this.page.getByRole("option", { name: status }).click();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(confirmPassword);
        await this.saveButton.click();
    }

    async searchUser(username: string): Promise<void>{
        await this.usernameInput.fill(username);
        await this.searchButton.click();
    }

    async searchUserByRole(role: string): Promise<void>{
        await this.userRoleDropdown.click();
        await this.page.getByRole("option", { name: role }).click();
        await this.searchButton.click();
    }

    async searchUserByStatus(status: string): Promise<void>{
        await this.statusDropdown.click();
        await this.page.getByRole("option", { name: status }).click();
        await this.searchButton.click();
    }

    async resetSearch(): Promise<void>{
        await this.resetButton.click();
    }

    async editUser(): Promise<void>{
        await this.editButton.first().click();
    }

    async deleteUser(): Promise<void>{
        await this.deleteButton.first().click();
        await this.confirmDeleteButton.click();
    }

    // Job Titles
    async openJobTitles(): Promise<void>{
        await this.jobDropdown.click();
        await this.jobTitlesOption.click();
    }

    async addJobTitle(title: string, description: string, note: string): Promise<void>{
        await this.addButton.click();
        await this.jobTitleInput.fill(title);
        await this.jobDescriptionInput.fill(description);
        await this.noteInput.fill(note);
        await this.saveButton.click();
    }

    // Organization
    async openGeneralInformation(): Promise<void>{
        await this.organizationDropdown.click();
        await this.generalInformationOption.click();
    }

    async updateOrganizationName(name: string): Promise<void>{
        await this.editToggle.click();
        await this.organizationNameInput.fill(name);
        await this.saveButton.click();
    }

    async openLocations(): Promise<void>{
        await this.organizationDropdown.click();
        await this.locationsOption.click();
    }

    async addLocation(locationName: string, city: string, country: string): Promise<void>{
        await this.addButton.click();
        await this.locationNameInput.fill(locationName);
        await this.cityInput.fill(city);
        await this.countryDropdown.click();
        await this.page.getByRole("option", { name: country }).click();
        await this.saveButton.click();
    }
}