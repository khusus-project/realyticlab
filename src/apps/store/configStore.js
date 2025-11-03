import { configureStore } from "@reduxjs/toolkit";
import rootReducers from "./reducers/rootReducers";
import { APP_LOADED } from "./reducers/asyncReducer";

export function configStore() {
  const store = configureStore({
    reducer: rootReducers,
    devTools: true,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
  store.dispatch({ type: APP_LOADED });
  return store;
}
