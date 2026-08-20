class RegisterPage{

    constructor(page){
        this.page=page;
        this.genderFemaleRadioBtn=page.locator("#gender-female")
        this.firstName=page.getByLabel("First name:")
        this.lastName=page.getByLabel("Last name:")
        this.emailtxtbox=page.getByLabel('Email:')
        this.pwdtxtbox=page.locator("#Password")
        this.confirmPwdtxtbox=page.locator("#ConfirmPassword")
        this.registerBtnSubmit=page.locator("#register-button")
    }

    async registerUser(firstname,lastname,email,password){
       await this.genderFemaleRadioBtn.click()
       await this.firstName.fill(firstname)
       await this.lastName.fill(lastname)
       await this.emailtxtbox.fill(email)
       await this.pwdtxtbox.fill(password)
       await this.confirmPwdtxtbox.fill(password)
       await this.registerBtnSubmit.click()

    }
}

export default RegisterPage;