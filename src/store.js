import { configureStore, createSlice, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import productsReducer from "./store/productsSlice";
import cartReducer from "./store/cartSlice";

// 1️⃣ User slice
const userSlice = createSlice({
  name: "user",
  initialState: { user: null, token: null },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});

export const { loginSuccess, logout } = userSlice.actions;

// 2️⃣ Persist config
const persistConfig = {
  key: "root",
  storage,
};

// 3️⃣ Combine all reducers
const rootReducer = combineReducers({
  user: userSlice.reducer,
  products: productsReducer,
  cart: cartReducer,
});

// 4️⃣ Wrap with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 5️⃣ Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // required for redux-persist
    }),
});

// 6️⃣ Persistor for Redux Persist
export const persistor = persistStore(store);
