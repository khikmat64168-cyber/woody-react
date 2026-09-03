import { createSelector } from 'reselect';
import { AppRootState } from '../../../lib/types/screen';

const selectProductsPage = (state: AppRootState) => state.productsPage;

export const retriveShop = createSelector(
  selectProductsPage,
  (ProductsPage) => ProductsPage.shop,
);

export const retriveChoosenProduct = createSelector(
  selectProductsPage,
  (ProductsPage) => ProductsPage.choosenProduct,
);

export const retrieveProducts = createSelector(
  selectProductsPage,
  (ProductsPage) => {
    console.log(
      "🔍 STAGE 7: Selector (selector.ts) → retrieveProducts ishga tushdi! Redux store dan products o'qilyapti:",
      ProductsPage.products,
    );
    return ProductsPage.products;
  },
);
