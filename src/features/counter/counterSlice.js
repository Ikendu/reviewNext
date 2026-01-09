import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: ["boy", "money"],
};

const counterReducer = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state, action) => {
      state.items.push(action.payload);
    },
    decrement: (state) => {
      state.items.pop();
    },
    // addWithPosition: (state, action) => {
    //   state.items.slice(action.payload, action.payload);
    // },
  },
});

export const { increment, decrement } = counterReducer.actions;
export default counterReducer.reducer;
