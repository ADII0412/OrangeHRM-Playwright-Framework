export interface LoginDetails{
    username: string;
    password: string;
    confirmPassword?: string;
    status: "Enabled" | "Disabled";
}