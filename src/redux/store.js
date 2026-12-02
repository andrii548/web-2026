import { legacy_createStore as createStore } from 'redux';
import cartReducer from './reducers';

const CART_STORAGE_KEY = 'cart';

function loadState() {
  try {
    const serialized = localStorage.getItem(CART_STORAGE_KEY);
    if (!serialized) return undefined;

    const parsed = JSON.parse(serialized);
    if (parsed && Array.isArray(parsed.items)) {
      return { items: parsed.items };
    }
    return undefined;
  } catch (err) {
    return undefined;
  }
}

function saveState(state) {
  try {
    const serialized = JSON.stringify({ items: state.items });
    localStorage.setItem(CART_STORAGE_KEY, serialized);
  } catch (err) {
  }
}

const preloadedState = loadState();
const store = createStore(cartReducer, preloadedState);

store.subscribe(() => {
  saveState(store.getState());
});

export default store;
