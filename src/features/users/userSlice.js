import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, thunkAPK) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      if (!response.ok) {
        throw new Error(response.status);
      }

      const data = await response.json();
      //   console.log(data);
      return data;
    } catch (error) {
      return thunkAPK.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  lists: [],
  pending: false,
  error: null,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.error = null;
        state.pending = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.lists = action.payload;
        state.pending = false;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.pending = false;
        state.error = action.payload;
      });
  },
});

export default usersSlice.reducer;
