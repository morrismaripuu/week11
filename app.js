const myShoppingList = ["apple", "bananas", "milk", "bread", "cookies"]; 
const btnShow = document.querySelector(  "button" );
const myList = document.querySelector(   "ol"     );

btnShow.addEventListener("click", () => {

for (let i = 0; i < myShoppingList.length; i++ ) {


    let listElement = document.createElement("li"); 
    listElement.innerText = myShoppingList [i]; 
    myList.appendChild( listElement );



    console.log(i + 1 + ". " + myShoppingList[i])

}


});


