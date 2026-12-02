import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import CartItem from '../components/CartItem';
import PrimaryButton from '../components/PrimaryButton';
import { clearCart } from '../redux/actions';
import { formatPrice } from '../utils/format';
import './CartPage.css';

function CartPage() {
  const cartItems = useSelector((state) => state.items);
  const dispatch = useDispatch();
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  function handleCheckout() {
    dispatch(clearCart());
    setIsOrderPlaced(true);
  }

  if (isOrderPlaced) {
    return (
      <div className="page">
        <h1 className="page-title">Кошик</h1>
        <div className="cart-order-success" role="status">
          <p className="cart-order-success-title">Замовлення успішно оформлено!</p>
          <p className="cart-order-success-text">
            Дякуємо за покупку! Ваш кошик очищено.
          </p>
          <div className="page-actions">
            <PrimaryButton to="/catalog">Повернутися до каталогу</PrimaryButton>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="page">
        <h1 className="page-title">Кошик</h1>
        <div className="cart-empty">
          <p className="empty-message">Ваш кошик порожній.</p>
          <div className="page-actions">
            <PrimaryButton to="/catalog">Повернутися до каталогу</PrimaryButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Кошик</h1>

      <div className="cart-list">
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-summary-info">
          <span className="cart-summary-count">Товарів у кошику: {totalCount} шт.</span>
          <div className="cart-summary-total">
            <span className="cart-summary-label">Загальна сума:</span>
            <span className="cart-summary-value">{formatPrice(totalAmount)}</span>
          </div>
        </div>
      </div>

      <div className="cart-actions">
        <PrimaryButton to="/catalog" variant="secondary">
          Назад до каталогу
        </PrimaryButton>
        <PrimaryButton onClick={handleCheckout}>
          Продовжити
        </PrimaryButton>
      </div>
    </div>
  );
}

export default CartPage;
