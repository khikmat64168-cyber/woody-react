import { createSlice } from '@reduxjs/toolkit';
import { ProductsPageState } from '../../../lib/types/screen';

const initialState: ProductsPageState = {
  shop: null,
  choosenProduct: null,
  products: [],
};

const ProductPageSlice = createSlice({
  name: 'productsPage',
  initialState,
  reducers: {
    setShop: (state, action) => {
      state.shop = action.payload;
    },
    setChosenProducts: (state, action) => {
      state.choosenProduct = action.payload;
    },

    setProducts: (state, action) => {
      console.log(
        '🟣 STAGE 6: Redux Reducer (slice.ts) → setProducts ishga tushdi! Yangi products:',
        JSON.parse(JSON.stringify(action.payload)),
      );
      state.products = action.payload;
    },
  },
});

export const { setProducts, setChosenProducts, setShop } =
  ProductPageSlice.actions;

const ProductPageReducer = ProductPageSlice.reducer;
export default ProductPageReducer;
