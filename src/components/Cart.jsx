import React, { useContext } from 'react';
import Modal from '../UI/Modal';
import CartContext from '../store/CartContext';
import { currencyFormatter } from '../util/formatting';
import Button from '../UI/Button';
import UserProgressContext from '../store/UserProgressContext';

const Cart = () => {
  const cartCtx = useContext(CartContext);
  const userProgressCtx = useContext(UserProgressContext);

  const cartTotal = cartCtx.items?.reduce(
    (totalPrice, item) => totalPrice + item.quantity * item.price,
    0
  ) ?? 0;

  return (
    <Modal className="cart" open={userProgressCtx.progress === 'cart'}>
      <h2>Your Cart</h2>

      <ul>
        {cartCtx.items.map((item) => (
          <li key={item.id}>
            {item.name} × {item.quantity} — {currencyFormatter.format(item.price)}
          </li>
        ))}
      </ul>

      <p className="cart-total">{currencyFormatter.format(cartTotal)}</p>

      <p className="modal-actions">
        <Button onClick={userProgressCtx.hideCart}>Close</Button>
        <Button onClick={userProgressCtx.showCheckout}>Go to Checkout</Button>
      </p>
    </Modal>
  );
};

export default Cart;
