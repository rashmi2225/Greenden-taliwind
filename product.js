//Product Search Functionality

var productContainer = document.getElementById("product-container")
var search = document.getElementById("search")
var productList = productContainer.querySelectorAll("div")

search.addEventListener("keyup", function(event) {

    var enteredValue = event.target.value.toUpperCase()

    for (var count = 0; count < productList.length; count++) {

        var productname = productList[count].querySelector("h1").textContent

        if (productname.toUpperCase().indexOf(enteredValue) < 0) {
            productList[count].style.display = "none"
        } else {
            productList[count].style.display = "block"
        }
    }
})
