function Cart({cart}){
    const removefromCart = (index) => {
        setCart(cart.filter((_, i) => i !== index));
    };

    const total = cart.reduce((sum, item) => sum + item.price, 0);

return (
    <div>
        <h2>Cart Page</h2>

        {cart.length === 0 && <p>Your cart is empty</p>}
        {cart.map((item, index) => (
            <div key={index}>
                <p>{item.name} - Rp {item.price.toFixed(2)}</p>
                <button onClick={() => removefromCart(index)}>Remove</button>
            </div>
        ))}
        <h3>Total: Rp {total}</h3>
    </div>
);
}

export default Cart;