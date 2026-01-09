import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../features/users/userSlice";
import counterReducer from "../features/counter/counterSlice";

export const store = configureStore({
  reducer: { counter: counterReducer, users: usersReducer },
});
