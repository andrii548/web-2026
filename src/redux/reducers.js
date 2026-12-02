import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QUANTITY,
  DECREMENT_QUANTITY,
  CLEAR_CART,
} from './actionTypes';

const initialState = {
  items: [],
};

export function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const incoming = action.payload;
      const addedQuantity =
        incoming.quantity && incoming.quantity > 0 ? incoming.quantity : 1;
      const existingItem = state.items.find((item) => item.id === incoming.id);

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === incoming.id
              ? { ...item, quantity: item.quantity + addedQuantity }
              : item
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { ...incoming, quantity: addedQuantity }],
      };
    }

    case INCREMENT_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };

    case DECREMENT_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case CLEAR_CART:
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
}

export default cartReducer;
