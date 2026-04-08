function Cart({
  cartItems,
  increaseQty,
  decreaseQty,
  removeItems,
  purchaseItems
}) {

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="cart-bar">

      {/* 🔥 Top Summary */}
      <div className="cart-left">
        <h3>Items: {totalItems}</h3>
        <h2>₹{total}</h2>
      </div>

      {/* 🔥 Cart Items */}
      <div className="cart-items">
        {cartItems.length === 0 ? (
          <p>Cart is Empty</p>
        ) : (
          cartItems.map((item) => (
            <div className="cart-item" key={item.id}>

              <span>{item.name}</span>

              <div className="qty">
                <button onClick={() => decreaseQty(item.id)}>➖</button>

                <span>{item.quantity}</span>

                <button onClick={() => increaseQty(item.id)}>➕</button>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeItems(item.id)}
              >
                ✕
              </button>

            </div>
          ))
        )}
      </div>

      {/* 🔥 Bottom Section */}
      <div className="cart-footer">
        <button
          className="purchase-btn"
          onClick={purchaseItems}
          disabled={cartItems.length === 0}
        >
          Checkout
        </button>
      </div>

    </div>
  );
}

export default Cart;