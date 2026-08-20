class HeaderPage{

    constructor(page){
         this.page=page;
         this.RegisterBtn=page.getByRole('link',{name:'Register'})
         this.LoginBtn=page.getByRole('link',{name:'Log in'})
         this.logoutBtn=page.getByRole('link', {name:'Log out'})
         this.shoppingCart=page.locator("//span[text()='Shopping cart']")
         this.wishlistBtn=page.locator("//span[text()='Wishlist']")
    }
async openRegisterPage(){
    await this.RegisterBtn.click()
}
async openLoginPage(){
    await this.LoginBtn.click()
}
async logout(){
    await this.logoutBtn.click()
}
async openCartPage(){
    await this.shoppingCart.click()
}


}

export default HeaderPage;