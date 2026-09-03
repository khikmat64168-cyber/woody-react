import {
  ProductCollection,
  ProductStatus,
  ProductCategory,
  ProductVolumeSize,
} from '../enums/product.enum';

export interface Product {
  [x: string]: any;
  _id: string;
  productStatus: ProductStatus;
  productCollection: ProductCollection;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productVolume: number;
  productCategory: ProductCategory;
  productVolumeSize: ProductVolumeSize;
  productDesc?: string;
  productImages: string[];
  productViews: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductInquery {
  length: number;
  order: string;
  page: number;
  limit: number;
  productCollection?: ProductCollection;
  search?: string;
}
