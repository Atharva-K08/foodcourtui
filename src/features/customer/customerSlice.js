import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createCustomer } from "./customerService";

const initialState = {
  loading: false,
  error: null,
  message: "",
};

export const createCustomerThunk = createAsyncThunk(
  "customer/createCustomer",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await createCustomer(userData);
      alert(response.message);
      return response;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  },
);

const CustomerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createCustomerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = "";
      })
      .addCase(createCustomerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
      })
      .addCase(createCustomerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || "Customer creation failed";
      });
  },
});

export default CustomerSlice.reducer;
