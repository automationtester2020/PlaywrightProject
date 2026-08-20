class LoginPage{

    constructor(page){
         this.page=page;
        this.emailForLogin=page.getByLabel("Email:")
        this.pwdForLogin=page.getByLabel("Password:")
        this.loginBtnSubmit=page.locator("//input[@type='submit' and @value='Log in']")

    }

    async loginuser(email,password){
        await this.emailForLogin.fill(email)
        await this.pwdForLogin.fill(password)
        await this.loginBtnSubmit.click()

    }
}

export default LoginPage;