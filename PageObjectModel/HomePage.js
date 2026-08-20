class HomePage{

    constructor(page){
         this.page=page;
         this.searchBox=page.locator("//input[@id='small-searchterms' and @value='Search store']")
         this.searchButton=page.locator("//input[@class='button-1 search-box-button']")
         this.addToCartBtn=page.locator("//input[@value='Add to cart']")
    }

async searchForProduct(productName){
    await this.searchBox.fill(productName)
    await this.searchButton.click()
}

async addToCart(){
    await this.addToCartBtn.click()
}

}

export default HomePage;