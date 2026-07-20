import { Locator, Page } from "@playwright/test";
import BasePage from "./BasePage";
import { Attachment, ContactDetails, Dependent, EmergencyContact, ImmigrationRecord, PersonalDetails } from "../models/PIMModels";

export class EmployeeDetailsPage extends BasePage{

    // Navigation
    readonly personalDetailsTab: Locator;
    readonly contactDetailsTab: Locator;
    readonly emergencyContactsTab: Locator;
    readonly dependentsTab: Locator;
    readonly immigrationTab: Locator;

    // Sections
    readonly personalDetailsSection: Locator;
    readonly contactDetailsSection: Locator;
    readonly emergencyContactsSection: Locator;
    readonly dependentsSection: Locator;
    readonly immigrationSection: Locator;
    readonly attachmentsSection: Locator;

    // Personal Details
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly employeeIdInput: Locator;
    readonly otherIdInput: Locator;
    readonly driversLicenseNumberInput: Locator;
    readonly licenseExpiryDateInput: Locator;
    readonly nationalityDropdown: Locator;
    readonly maritalStatusDropdown: Locator;
    readonly dateOfBirthInput: Locator;
    readonly maleRadioButton: Locator;
    readonly femaleRadioButton: Locator;
    readonly personalDetailsSaveButton: Locator;

    // Contact Details
    readonly street1Input: Locator;
    readonly street2Input: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly zipCodeInput: Locator;
    readonly countryDropdown: Locator;
    readonly homePhoneInput: Locator;
    readonly mobilePhoneInput: Locator;
    readonly workPhoneInput: Locator;
    readonly workEmailInput: Locator;
    readonly otherEmailInput: Locator;
    readonly contactDetailsSaveButton: Locator;

    // Emergency Contacts
    readonly emergencyContactsForm: Locator;
    readonly addEmergencyContactButton: Locator;
    readonly emergencyContactsTable: Locator;
    readonly emergencyContactsRows: Locator;

    // Dependents
    readonly dependentsForm: Locator;
    readonly addDependentButton: Locator;
    readonly dependentsTable: Locator;
    readonly dependentsRows: Locator;

    // Immigration
    readonly immigrationForm: Locator;
    readonly addImmigrationRecordButton: Locator;
    readonly immigrationTable: Locator;
    readonly immigrationRows: Locator;

    // Attachments
    readonly attachmentsForm: Locator;
    readonly addAttachmentButton: Locator;
    readonly attachmentsTable: Locator;
    readonly attachmentsRows: Locator;

    constructor(page: Page){
        super(page);

        // Navigation
        this.personalDetailsTab = page.getByRole('link',{name:'Personal Details'});
        this.contactDetailsTab = page.getByRole('link',{name:'Contact Details'});
        this.emergencyContactsTab = page.getByRole('link',{name:'Emergency Contacts'});
        this.dependentsTab = page.getByRole('link',{name:'Dependents'});
        this.immigrationTab = page.getByRole('link',{name:'Immigration'});

        // Sections
        this.personalDetailsSection = page.locator('.orangehrm-edit-employee-content').filter({
            has: page.getByRole('heading',{name:'Personal Details'})
        });

        this.contactDetailsSection = page.locator('.orangehrm-edit-employee-content').filter({
            has: page.getByRole('heading',{name:'Contact Details'})
        });

        this.emergencyContactsSection = page.locator('.orangehrm-edit-employee-content').filter({
            has: page.getByRole('heading',{name:'Assigned Emergency Contacts'})
        });

        this.dependentsSection = page.locator('.orangehrm-edit-employee-content').filter({
            has: page.getByRole('heading',{name:'Assigned Dependents'})
        });

        this.immigrationSection = page.locator('.orangehrm-edit-employee-content').filter({
            has: page.getByRole('heading',{name:'Assigned Immigration Records'})
        });

        this.attachmentsSection = page.locator('.orangehrm-edit-employee-content').filter({
            has: page.getByRole('heading',{name:'Attachments'})
        });

        // Personal Details
        this.firstNameInput = this.personalDetailsSection.locator('input[name="firstName"]');
        this.middleNameInput = this.personalDetailsSection.locator('input[name="middleName"]');
        this.lastNameInput = this.personalDetailsSection.locator('input[name="lastName"]');
        this.employeeIdInput = this.personalDetailsSection.locator('.oxd-input-group').filter({hasText:'Employee Id'}).locator('input');
        this.otherIdInput = this.personalDetailsSection.locator('.oxd-input-group').filter({hasText:'Other Id'}).locator('input');
        this.driversLicenseNumberInput = this.personalDetailsSection.locator('.oxd-input-group').filter({hasText:"Driver's License Number"}).locator('input');
        this.licenseExpiryDateInput = this.personalDetailsSection.locator('.oxd-input-group').filter({hasText:'License Expiry Date'}).locator('input');
        this.nationalityDropdown = this.personalDetailsSection.locator('.oxd-input-group').filter({hasText:'Nationality'}).locator('.oxd-select-text');
        this.maritalStatusDropdown = this.personalDetailsSection.locator('.oxd-input-group').filter({hasText:'Marital Status'}).locator('.oxd-select-text');
        this.dateOfBirthInput = this.personalDetailsSection.locator('.oxd-input-group').filter({hasText:'Date of Birth'}).locator('input');
        this.maleRadioButton = this.personalDetailsSection.getByRole('radio',{name:'Male'});
        this.femaleRadioButton = this.personalDetailsSection.getByRole('radio',{name:'Female'});
        this.personalDetailsSaveButton = this.personalDetailsSection.getByRole('button',{name:'Save'});

        // Contact Details
        this.street1Input = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Street 1'}).locator('input');
        this.street2Input = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Street 2'}).locator('input');
        this.cityInput = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'City'}).locator('input');
        this.stateInput = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'State/Province'}).locator('input');
        this.zipCodeInput = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Zip/Postal Code'}).locator('input');
        this.countryDropdown = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Country'}).locator('.oxd-select-text');
        this.homePhoneInput = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Home'}).locator('input');
        this.mobilePhoneInput = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Mobile'}).locator('input');
        this.workPhoneInput = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Work'}).locator('input');
        this.workEmailInput = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Work Email'}).locator('input');
        this.otherEmailInput = this.contactDetailsSection.locator('.oxd-input-group').filter({hasText:'Other Email'}).locator('input');
        this.contactDetailsSaveButton = this.contactDetailsSection.getByRole('button',{name:'Save'});

        // Emergency Contacts
        this.emergencyContactsForm = this.emergencyContactsSection.locator('form');
        this.addEmergencyContactButton = this.emergencyContactsSection.getByRole('button',{name:'Add'});
        this.emergencyContactsTable = this.emergencyContactsSection.locator('.oxd-table-body');
        this.emergencyContactsRows = this.emergencyContactsTable.locator('.oxd-table-card');

        // Dependents
        this.dependentsForm = this.dependentsSection.locator('form');
        this.addDependentButton = this.dependentsSection.getByRole('button',{name:'Add'});
        this.dependentsTable = this.dependentsSection.locator('.oxd-table-body');
        this.dependentsRows = this.dependentsTable.locator('.oxd-table-card');

        // Immigration
        this.immigrationForm = this.immigrationSection.locator('form');
        this.addImmigrationRecordButton = this.immigrationSection.getByRole('button',{name:'Add'});
        this.immigrationTable = this.immigrationSection.locator('.oxd-table-body');
        this.immigrationRows = this.immigrationTable.locator('.oxd-table-card');

        // Attachments
        this.attachmentsForm = this.attachmentsSection.locator('form');
        this.addAttachmentButton = this.attachmentsSection.getByRole('button',{name:'Add'});
        this.attachmentsTable = this.attachmentsSection.locator('.oxd-table-body');
        this.attachmentsRows = this.attachmentsTable.locator('.oxd-table-card');
    }

    // Navigation
    async gotoPersonalDetails(): Promise<void>{
        await this.personalDetailsTab.click();
    }

    async gotoContactDetails(): Promise<void>{
        await this.contactDetailsTab.click();
    }

    async gotoEmergencyContacts(): Promise<void>{
        await this.emergencyContactsTab.click();
    }

    async gotoDependents(): Promise<void>{
        await this.dependentsTab.click();
    }

    async gotoImmigration(): Promise<void>{
        await this.immigrationTab.click();
    }

    // Personal Details
    async updatePersonalDetails(details: PersonalDetails): Promise<void>{
        await this.fillIfProvided(this.firstNameInput,details.firstName);
        await this.fillIfProvided(this.middleNameInput,details.middleName);
        await this.fillIfProvided(this.lastNameInput,details.lastName);
        await this.fillIfProvided(this.employeeIdInput,details.employeeId);
        await this.fillIfProvided(this.otherIdInput,details.otherId);
        await this.fillIfProvided(this.driversLicenseNumberInput,details.driversLicenseNumber);
        await this.fillIfProvided(this.licenseExpiryDateInput,details.licenseExpiryDate);
        await this.selectDropdown(this.nationalityDropdown,details.nationality);
        await this.selectDropdown(this.maritalStatusDropdown,details.maritalStatus);
        await this.fillIfProvided(this.dateOfBirthInput,details.dateOfBirth);

        if(details.gender === "Male"){
            await this.maleRadioButton.check();
        }

        if(details.gender === "Female"){
            await this.femaleRadioButton.check();
        }

        await this.personalDetailsSaveButton.click();
    }

    // Contact Details
    async updateContactDetails(details: ContactDetails): Promise<void>{
        await this.fillIfProvided(this.street1Input,details.street1);
        await this.fillIfProvided(this.street2Input,details.street2);
        await this.fillIfProvided(this.cityInput,details.city);
        await this.fillIfProvided(this.stateInput,details.state);
        await this.fillIfProvided(this.zipCodeInput,details.zipCode);
        await this.selectDropdown(this.countryDropdown,details.country);
        await this.fillIfProvided(this.homePhoneInput,details.homePhone);
        await this.fillIfProvided(this.mobilePhoneInput,details.mobilePhone);
        await this.fillIfProvided(this.workPhoneInput,details.workPhone);
        await this.fillIfProvided(this.workEmailInput,details.workEmail);
        await this.fillIfProvided(this.otherEmailInput,details.otherEmail);
        await this.contactDetailsSaveButton.click();
    }

    // Emergency Contacts
    private emergencyContactRow(name: string): Locator{
        return this.emergencyContactsRows.filter({has: this.page.getByText(name,{exact:true})});
    }

    async addEmergencyContact(contact: EmergencyContact): Promise<void>{
        await this.addEmergencyContactButton.click();

        const form = this.page.locator('form').filter({has:this.page.getByRole('heading',{name:'Save Emergency Contact'})});

        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Name'}).locator('input'), contact.name);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Relationship'}).locator('input'), contact.relationship);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Mobile'}).locator('input'), contact.mobile);
        await form.getByRole('button',{name:'Save'}).click();
        await this.waitForLoader();
    }

    async editEmergencyContact(name: string, contact: EmergencyContact): Promise<void>{
        await this.emergencyContactRow(name).locator('.bi-pencil-fill').click();

        const form = this.page.locator('form').filter({has:this.page.getByRole('heading',{name:'Save Emergency Contact'})});

        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Name'}).locator('input'), contact.name);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Relationship'}).locator('input'),contact.relationship);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Mobile'}).locator('input'),contact.mobile);
        await form.getByRole('button',{name:'Save'}).click();
        await this.waitForLoader();
    }

    async deleteEmergencyContact(name: string): Promise<void>{
        await this.emergencyContactRow(name).locator('.bi-trash').click();
        await this.page.getByRole('button',{name:'Yes, Delete'}).click();
        await this.waitForLoader();
    }

    //Dependent
    private dependentRow(name: string): Locator {
        return this.dependentsRows.filter({has: this.page.getByText(name, { exact: true })});
    }

    async addDependent(dependent: Dependent): Promise<void> {
        await this.addDependentButton.click();

        const form = this.page.locator('form').filter({has: this.page.getByRole('heading', {name: 'Save Dependent'})});

        await this.fillIfProvided(form.locator('.oxd-input-group').filter({ hasText: 'Name' }).locator('input'), dependent.name);
        await this.selectDropdown(form.locator('.oxd-input-group').filter({ hasText: 'Relationship' }).locator('.oxd-select-text'), dependent.relationship);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({ hasText: 'Date of Birth' }).locator('input'),dependent.dateOfBirth);
        await form.getByRole('button', { name: 'Save' }).click();
        await this.waitForLoader();
    }

    async editDependent(name: string,dependent: Dependent): Promise<void> {
        await this.dependentRow(name).locator('.bi-pencil-fill').click();

        const form = this.page.locator('form').filter({has: this.page.getByRole('heading', {name: 'Save Dependent'})});

        await this.fillIfProvided(form.locator('.oxd-input-group').filter({ hasText: 'Name' }).locator('input'),dependent.name);
        await this.selectDropdown(form.locator('.oxd-input-group').filter({ hasText: 'Relationship' }).locator('.oxd-select-text'),dependent.relationship);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({ hasText: 'Date of Birth' }).locator('input'),dependent.dateOfBirth);
        await form.getByRole('button', { name: 'Save' }).click();
        await this.waitForLoader();
    }

    async deleteDependent(name: string): Promise<void> {
        await this.dependentRow(name).locator('.bi-trash').click();
        await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
        await this.waitForLoader();
    }

    //Immigration
    private immigrationRecordRow(number: string): Locator {
        return this.immigrationRows.filter({has:this.page.getByText(number,{exact:true})});
    }

    async addImmigrationRecord(record: ImmigrationRecord): Promise<void> {
        await this.addImmigrationRecordButton.click();

        const form = this.page.locator('form').filter({has:this.page.getByRole('heading',{name:'Add Immigration Record'})});

        if(record.document === "Passport"){
            await form.getByRole('radio',{name:'Passport'}).check();
        }

        if(record.document === "Visa"){
            await form.getByRole('radio',{name:'Visa'}).check();
        }

        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Number'}).locator('input'),record.number);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Issued By'}).locator('input'),record.issuedBy);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Issued Date'}).locator('input'),record.issuedDate);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Expiry Date'}).locator('input'),record.expiryDate);
        await form.getByRole('button',{name:'Save'}).click();
        await this.waitForLoader();
    }

    async editImmigrationRecord(number: string,record: ImmigrationRecord): Promise<void> {
        await this.immigrationRecordRow(number).locator('.bi-pencil-fill').click();

        const form = this.page.locator('form').filter({has:this.page.getByRole('heading',{name:'Edit Immigration Record'})});

        if(record.document === "Passport"){
            await form.getByRole('radio',{name:'Passport'}).check();
        }

        if(record.document === "Visa"){
            await form.getByRole('radio',{name:'Visa'}).check();
        }

        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Number'}).locator('input'),record.number);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Issued By'}).locator('input'),record.issuedBy);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Issued Date'}).locator('input'),record.issuedDate);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Expiry Date'}).locator('input'),record.expiryDate);
        await form.getByRole('button',{name:'Save'}).click();
        await this.waitForLoader();
    }

    async deleteImmigrationRecord(number: string): Promise<void> {
        await this.immigrationRecordRow(number).locator('.bi-trash').click();
        await this.page.getByRole('button',{name:'Yes, Delete'}).click();
        await this.waitForLoader();
    }

    //Attachments
    private attachmentRow(fileName: string): Locator {
        return this.attachmentsRows.filter({has:this.page.getByText(fileName,{exact:true})});
    }

    async addAttachment(attachment: Attachment): Promise<void> {
        await this.addAttachmentButton.click();

        const form = this.page.locator('form').filter({has:this.page.getByRole('heading',{name:'Add Attachment'})});

        await form.locator('input[type="file"]').setInputFiles(attachment.file);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Description'}).locator('textarea'),attachment.description);
        await form.getByRole('button',{name:'Save'}).click();
        await this.waitForLoader();
    }

    async editAttachment(fileName: string,attachment: Attachment): Promise<void> {
        await this.attachmentRow(fileName).locator('.bi-pencil-fill').click();

        const form = this.page.locator('form').filter({has:this.page.getByRole('heading',{name:'Edit Attachment'})});

        await form.locator('input[type="file"]').setInputFiles(attachment.file);
        await this.fillIfProvided(form.locator('.oxd-input-group').filter({hasText:'Description'}).locator('textarea'),attachment.description);
        await form.getByRole('button',{name:'Save'}).click();
        await this.waitForLoader();
    }

    async deleteAttachment(fileName: string): Promise<void> {
        await this.attachmentRow(fileName).locator('.bi-trash').click();
        await this.page.getByRole('button',{name:'Yes, Delete'}).click();
        await this.waitForLoader();
    }
}