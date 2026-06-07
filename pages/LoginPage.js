class LoginPage{
    //constructor functin to initialize the object or class variable.

//1. page object repository
//2. page operation methods
//3. constructor function


//construction function and page object repository
constructor(page) {
        this.page=page;
        this.usernameInput= page.locator("//input[@id='userName']");
        this.passwordInput= page.locator("//input[@id='password']");
        this.loginButton= page.locator("//button[text()='Login']");
}

//3. Operation methods
//Navigate to login page
async navigateToLogin(){
    await this.page.goto("/login");
}

//login with valid username and password
async login(username, password){
await this.usernameInput.fill(username);
await this.passwordInput.fill(password);
await this.loginButton.click();
}

}
// we want to use it to write test code under test folder
module.exports ={ LoginPage };