import React, { ChangeEvent, useEffect, useState } from 'react';
import { Box, Button, Container, Stack } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import Badge from '@mui/material/Badge';
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { useDispatch, useSelector } from 'react-redux';
import { createSelector, Dispatch } from '@reduxjs/toolkit';
import { setProducts } from './slice';
import { Product, ProductInquery } from '../../../lib/types/product';
import { retrieveProducts } from './selector';
import ProductService from '../../services/ProductService';
import { ProductCollection } from '../../../lib/enums/product.enum';
import { serverApi, getPrice } from '../../../lib/config';
import { useHistory } from 'react-router-dom';
import { CartItem } from '../../../lib/types/search';

const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});

const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products(props: ProductsProps) {
  const { onAdd } = props;
  const dispatch = useDispatch();
  const { products } = useSelector(productsRetriever);
  const { setProducts } = actionDispatch(dispatch);
  const [productSearch, setProductSearch] = useState<ProductInquery>({
    page: 1,
    limit: 8,
    order: 'createdAt',
    productCollection: ProductCollection.BED,
    search: '',
    length: 0,
  });

  const [searchText, setSearchText] = useState<string>('');
  const history = useHistory();

  useEffect(() => {
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => console.log(err));
  }, [productSearch]);

  useEffect(() => {
    if (searchText === '') {
      setProductSearch((prev) =>
        prev.search !== '' ? { ...prev, search: '' } : prev,
      );
    }
  }, [searchText]);

  const searchCollectionHandler = (collection: ProductCollection) => {
    setProductSearch((prev) => ({
      ...prev,
      page: 1,
      productCollection: collection,
    }));
  };

  const searchAllHandler = () => {
    setProductSearch((prev) => {
      const { productCollection, ...rest } = prev;
      return { ...rest, page: 1 };
    });
  };

  const searchOrderHandler = (order: string) => {
    setProductSearch((prev) => ({ ...prev, page: 1, order: order }));
  };

  const searchProductHandler = () => {
    setProductSearch((prev) => ({ ...prev, search: searchText }));
  };

  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    setProductSearch((prev) => ({ ...prev, page: value }));
  };

  const chooseFurnitureHandler = (id: string) => {
    history.push(`/products/${id}`);
  };

  // 3D tilt: sichqoncha kartaning qaysi nuqtasida turganiga qarab rotateX/rotateY hisoblanadi
  const tiltMoveHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -10;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;
  };

  const tiltLeaveHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <div className={'products'}>
      <Container>
        <Stack flexDirection={'column'} alignItems={'center'}>
          <Stack className={'avatar-big-box'}>
            <Stack className={'top-text'}>
              <p>Woody Shop</p>
              <Stack className={'single-search-big-box'}>
                <input
                  type={'search'}
                  className={'single-search-input'}
                  name={'singleResearch'}
                  placeholder={'Type here'}
                  value={searchText}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') searchProductHandler();
                  }}
                />
                <Button
                  className={'single-button-search'}
                  variant="contained"
                  endIcon={<SearchIcon />}
                  onClick={searchProductHandler}
                >
                  Search
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <Stack className={'product-category'}>
            <div className={'category-main'}>
              <Button
                variant={'contained'}
                className={'all-btn'}
                color={
                  !productSearch.productCollection ? 'primary' : 'secondary'
                }
                onClick={searchAllHandler}
              >
                ALL
              </Button>
              <Button
                variant={'contained'}
                color={
                  productSearch.productCollection === ProductCollection.BED
                    ? 'primary'
                    : 'secondary'
                }
                onClick={() => searchCollectionHandler(ProductCollection.BED)}
              >
                BED
              </Button>
              <Button
                variant={'contained'}
                color={
                  productSearch.productCollection === ProductCollection.ARMCHAIR
                    ? 'primary'
                    : 'secondary'
                }
                onClick={() =>
                  searchCollectionHandler(ProductCollection.ARMCHAIR)
                }
              >
                ARMCHAIR
              </Button>
              <Button
                variant={'contained'}
                color={
                  productSearch.productCollection === ProductCollection.SOFA
                    ? 'primary'
                    : 'secondary'
                }
                onClick={() => searchCollectionHandler(ProductCollection.SOFA)}
              >
                SOFA
              </Button>
              <Button
                variant={'contained'}
                color={
                  productSearch.productCollection === ProductCollection.TABLE
                    ? 'primary'
                    : 'secondary'
                }
                onClick={() => searchCollectionHandler(ProductCollection.TABLE)}
              >
                TABLE
              </Button>
              <Button
                variant={'contained'}
                color={
                  productSearch.productCollection === ProductCollection.CHAIR
                    ? 'primary'
                    : 'secondary'
                }
                onClick={() => searchCollectionHandler(ProductCollection.CHAIR)}
              >
                CHAIR
              </Button>

              <Button
                variant={'contained'}
                color={
                  productSearch.productCollection === ProductCollection.WARDROBE
                    ? 'primary'
                    : 'secondary'
                }
                onClick={() =>
                  searchCollectionHandler(ProductCollection.WARDROBE)
                }
              >
                WARDROBE
              </Button>
            </div>
          </Stack>

          <Stack className={'list-category-section'}>
            <Stack className={'product-wrapper'}>
              {products.length !== 0 ? (
                products.map((product: Product) => {
                  const imagePath = product.productImages?.[0]
                    ? `${serverApi}/${product.productImages[0]}`
                    : '/img/default-product.jpg';
                  const sizeVolume =
                    product.productCollection === ProductCollection.BED
                      ? product.productVolume + 'litre'
                      : product.productSize + 'size';
                  return (
                    <Stack
                      key={product._id}
                      className={'product-card'}
                      onClick={() => chooseFurnitureHandler(product._id)}
                      onMouseMove={tiltMoveHandler}
                      onMouseLeave={tiltLeaveHandler}
                    >
                      <Stack
                        className={'product-img'}
                        sx={{ backgroundImage: `url(${imagePath})` }}
                      >
                        {/* <div className={'product-sale'}>{sizeVolume}</div> */}
                        <Button
                          className={'shop-btn'}
                          onClick={(e) => {
                            onAdd({
                              _id: product._id,
                              quantity: 1,
                              name: product.productName,
                              price: getPrice(product.productPrice),
                              image: product.productImages[0],
                            });
                            e.stopPropagation();
                          }}
                        >
                          <img
                            src={'/icons/shopping-cart.svg'}
                            alt="shopping cart"
                            style={{ display: 'flex' }}
                          />
                        </Button>
                        <Button className={'view-btn'} sx={{ right: '36px' }}>
                          <Badge
                            badgeContent={product.productViews}
                            color="secondary"
                          >
                            <RemoveRedEyeIcon
                              sx={{
                                color:
                                  product.productViews === 0 ? 'gray' : 'white',
                              }}
                            />
                          </Badge>
                        </Button>
                      </Stack>
                      <Box className={'product-desc'}>
                        <span className={'product-title'}>
                          {product.productName}
                        </span>
                        <div className={'product-desc'}>
                          <MonetizationOnIcon />
                          {getPrice(product.productPrice)}
                        </div>
                      </Box>
                    </Stack>
                  );
                })
              ) : (
                <Box className="no-data">Products are not available!</Box>
              )}
            </Stack>

            <Stack className={'furnitures-filter-section'}>
              <Stack className={'furnitures-filter-box'}>
                <Button
                  variant={'contained'}
                  color={
                    productSearch.order === 'createdAt'
                      ? 'primary'
                      : 'secondary'
                  }
                  className={'order'}
                  onClick={() => searchOrderHandler('createdAt')}
                >
                  New
                </Button>
                <Button
                  variant={'contained'}
                  className={'order'}
                  color={
                    productSearch.order === 'productPrice'
                      ? 'primary'
                      : 'secondary'
                  }
                  onClick={() => searchOrderHandler('productPrice')}
                >
                  Price
                </Button>
                <Button
                  variant={'contained'}
                  className={'order'}
                  color={
                    productSearch.order === 'productViews'
                      ? 'primary'
                      : 'secondary'
                  }
                  onClick={() => searchOrderHandler('productViews')}
                >
                  Views
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <Stack className={'pagination-section'}>
            <Pagination
              count={
                productSearch.length !== 0
                  ? productSearch.page + 1
                  : productSearch.page
              }
              page={productSearch.page}
              renderItem={(item) => (
                <PaginationItem
                  components={{
                    previous: ArrowBackIcon,
                    next: ArrowForwardIcon,
                  }}
                  {...item}
                  color={'secondary'}
                />
              )}
              onChange={paginationHandler}
            />
          </Stack>
        </Stack>
      </Container>

      <div className={'brands-logo'}>
        <Container className={'family-brands'}>
          <Box className={'category-title'}>Our Partners</Box>
          <Stack className={'brand-list'}>
            <Box className={'review-box'}>
              <img src={'/img/partner11.png'} alt="gurme" />
            </Box>
            <Box className={'review-box'}>
              <img src={'/img/partner22.png'} alt="seafood" />
            </Box>
            <Box className={'review-box'}>
              <img src={'/img/partner33.png'} alt="doner" />
            </Box>
          </Stack>
        </Container>
      </div>

      <div className={'address'}>
        <Container maxWidth="lg">
          <Stack className={'address-area'}>
            <Box className={'title'}>Our Location</Box>
            <iframe
              title="Our Address - Tashkent Chilanzar"
              style={{
                marginTop: '30px',
                borderRadius: '12px',
                border: '1px solid rgba(212, 163, 115, 0.3)',
                boxShadow: '0 0 20px rgba(0, 0, 0, 0.4)',
              }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47971.8385317734!2d69.1764103126786!3d41.27808027731776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8a0e2343a41f%3A0x2a17cf4a40871b0c!2sChilanzar%20District%2C%20Tashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s"
              width="100%"
              height="500"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </Stack>
        </Container>
      </div>
    </div>
  );
}
