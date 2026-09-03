import { Client } from './client';
import { Order } from './order';
import { Product } from './product';

/** REACT APP STATE  */

export interface AppRootState {
  homePage: HomePageState;
  productsPage: ProductsPageState;
  ordersPage: OrderPageState;
}
/** HOMEPAGE  */
export interface HomePageState {
  popularFurnitures: Product[];
  newFurnitures: Product[];
  topUsers: Client[];
}

/** PRODUCTS PAGE */

export interface ProductsPageState {
  shop: Client | null;
  choosenProduct: Product | null;
  products: Product[];
}

/** ORDERS PAGE */

export interface OrderPageState {
  pauseOrders: Order[];
  processOrders: Order[];
  finishedOrders: Order[];
}
