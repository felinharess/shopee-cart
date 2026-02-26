//Quais ações fazer:
//adicionar item
async function addItem(userCart, item) {
    userCart.push(item)
    return 
};
//calcular valor total
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subtotal(),0);
    console.log("Shopee Cart Total is: ")
    console.log(result)
};
//deletar item do carrinho
async function deleteItem(userCart, name){
    const index = userCart.findIndex((item) => item.name === name)
    
    if(index != -1) userCart.splice(index, 1);
         
};
//diminuir quantidade
async function removeItem(userCart, item){
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    if(indexFound === -1){
        console.log('item nao encontrado');
        return;
    };
    if(userCart[indexFound].quantity === 1){
        userCart.splice(indexFound, 1);
        return;
    }
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1;
        return;
    };

};

async function displayCart(userCart){
    console.log("Shopee Cart List: ");
    userCart.forEach((item, index) => {
        console.log(`${index +1}. ${item.name} - R$ ${item.price} - ${item.quantity} itens - Subtotal ${item.subtotal()}`)
    });
};
export { 
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart,
};