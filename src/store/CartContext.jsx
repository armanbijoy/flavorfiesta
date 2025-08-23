import { createContext, useReducer } from "react";

// Create a Context object for the Cart
// This allows us to share cart data across components without prop-drilling
const CartContext = createContext();

// Reducer function to manage cart state (items added/removed)
const cartReducer = (state, action) => {
  // Handle adding item to cart
  if (action.type === "ADD_ITEM") {
    // Check if the item already exists in the cart
    const existingCartItemIndex = state.items.findIndex(
      (item) => item.id === action.item.id
    );

    // Copy the current state of items (immutability principle)
    const updatedItems = [...state.items];

    if (existingCartItemIndex > -1) {
      // If item already exists, increase its quantity by 1
      const updatedItem = {
        ...state.items[existingCartItemIndex],
        quantity: state.items[existingCartItemIndex].quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      // If item is not in the cart, add it with quantity = 1
      updatedItems.push({ ...action.item, quantity: 1 });
    }

    // Return the updated state
    return { ...state, items: updatedItems };
  }

  // Handle removing item from cart
  if (action.type === "REMOVE_ITEM") {
    // Find the item in the cart by id
    const existingCartItemIndex = state.items.findIndex(
      (item) => item.id === action.id
    );

    const existingCartItem = state.items[existingCartItemIndex];
    const updatedItems = [...state.items];

    if (existingCartItem.quantity === 1) {
      // If item has quantity 1, remove it from the cart
      updatedItems.splice(existingCartItemIndex, 1);
    } else {
      // If item has more than 1 quantity, decrease it by 1
      const updatedItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity - 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    }

    // Return the updated state
    return { ...state, items: updatedItems };
  }

  // Default return if no matching action type
  return state;
};

// Context Provider Component
export const CartContextProvider = ({ children }) => {
  // useReducer hook for managing cart state
  // cart = current state, dispatchCartAction = function to send actions
  const [cart, dispatchCartAction] = useReducer(cartReducer, { items: [] });

  // Function to add an item to the cart
  const addItem = (item) => {
    dispatchCartAction({ type: "ADD_ITEM", item });
  };

  // Function to remove an item from the cart
  const removeItem = (id) => {
    dispatchCartAction({ type: "REMOVE_ITEM", id });
  };

  // Object to store cart state and functions
  const cartContext = {
    items: cart.items, // current list of cart items
    addItem,           // function to add items
    removeItem,        // function to remove items
  };


  // Provide cart context to all child components
  return (
    <CartContext.Provider value={cartContext}>
      {children}
    </CartContext.Provider>
  );
};

// Export CartContext for use in other components
export default CartContext;
