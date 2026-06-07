class BooksPage{

    constructor(page) {
        this.page=page;
        this.userNameLabel=page.locator("//label[@id='userName-value']");
        this.logoutButton=page.locator("//button[text()='Logout']");

    }

    //Verify the logged in user name label
    async getUserNameText(){
        return await this.userNameLabel.textContent();
    }

    //Verify the login butto is visible
    async getLogOutButtonTitle(){
        return await this.logoutButton.textContent();
    }
}
module.exports= { BooksPage };