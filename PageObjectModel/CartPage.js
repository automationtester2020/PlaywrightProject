class CartPage{

    constructor(page){
         this.page=page;
         this.cartProduct=page.locator(".cart-item-row")

    }

    async verifyProduct(){
     return await this.cartProduct.isVisible()
   //     await expect(cartPage.cartProduct).toBeVisible()
    }

    
}

export default CartPage;