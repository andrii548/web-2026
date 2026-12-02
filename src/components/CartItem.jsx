import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import TreeImage from './TreeImage';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from '../redux/actions';
import { formatPrice, treeImageSize } from '../utils/format';
import './CartItem.css';

function CartItem({ item }) {
  const dispatch = useDispatch();
  const itemLink = `/catalog/${item.treeId || item.id}`;
  const lineTotal = item.price * item.quantity;

  return (
    <article className="cart-item">
      <Link to={itemLink} className="cart-item-image-link">
        <TreeImage
          className="cart-item-image"
          src={item.imageUrl}
          alt={item.manufacturer}
          colors={item.colors}
          snow={item.snow}
          tint={item.tint}
          size={treeImageSize(item.height || 180)}
        />
      </Link>

      <div className="cart-item-details">
        <Link to={itemLink} className="cart-item-title">
          {item.manufacturer}
        </Link>

        <div className="cart-item-meta">
          {item.height && <span>Висота: {item.height} см</span>}
          {item.stand && <span>Підставка: {item.stand}</span>}
          {item.addon && <span>Комплектація: {item.addon}</span>}
        </div>

        <p className="cart-item-unit-price">
          Ціна за шт.: <strong>{formatPrice(item.price)}</strong>
        </p>
      </div>

      <div className="cart-item-controls">
        <div className="quantity-controls" aria-label="Кількість товару">
          <button
            type="button"
            className="quantity-btn"
            onClick={() => dispatch(decrementQuantity(item.id))}
            aria-label="Зменшити кількість"
          >
            −
          </button>
          <span className="quantity-value">{item.quantity}</span>
          <button
            type="button"
            className="quantity-btn"
            onClick={() => dispatch(incrementQuantity(item.id))}
            aria-label="Збільшити кількість"
          >
            +
          </button>
        </div>

        <p className="cart-item-total">{formatPrice(lineTotal)}</p>

        <button
          type="button"
          className="cart-item-remove"
          onClick={() => dispatch(removeFromCart(item.id))}
          aria-label={`Видалити ${item.manufacturer} з кошика`}
        >
          Видалити
        </button>
      </div>
    </article>
  );
}

export default CartItem;
