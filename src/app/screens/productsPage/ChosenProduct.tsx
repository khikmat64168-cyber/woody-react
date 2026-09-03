import React, { useEffect, useState } from 'react';
import { Container, Stack, Box, Typography } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

// Types for 'swiper' may not resolve correctly with the package "exports" field in some setups.
// Ignore TS here to avoid the implicit any / declaration resolution error.
// @ts-ignore
import { FreeMode, Navigation, Thumbs } from 'swiper';

import { useDispatch, useSelector } from 'react-redux';
import { createSelector, Dispatch } from '@reduxjs/toolkit';
import { setChosenProducts, setShop } from './slice';
import { Product } from '../../../lib/types/product';
import { retriveChoosenProduct, retriveShop } from './selector';
import { useParams } from 'react-router-dom';
import ProductService from '../../services/ProductService';
import ClientService from '../../services/ClientService';
import { serverApi, getPrice } from '../../../lib/config';
import { Client } from '../../../lib/types/client';
import { CartItem } from '../../../lib/types/search';

const actionDispatch = (dispatch: Dispatch) => ({
  setShop: (data: Client) => dispatch(setShop(data)),
  setChosenProducts: (data: Product) => dispatch(setChosenProducts(data)),
});

const choosenProductsRetriever = createSelector(
  retriveChoosenProduct,
  (chosenProducts) => ({
    chosenProducts,
  }),
);

const shopRetriever = createSelector(retriveShop, (shop) => ({
  shop,
}));

interface ChoosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProductPage(props: ChoosenProductProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();

  const { setShop, setChosenProducts } = actionDispatch(useDispatch());
  const { chosenProducts } = useSelector(choosenProductsRetriever);
  const { shop } = useSelector(shopRetriever);

  const [quantity, setQuantity] = useState<number>(1);
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  useEffect(() => {
    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => setChosenProducts(data))
      .catch((err) => console.log(err));

    const client = new ClientService();
    client
      .getShop()
      .then((data) => setShop(data))
      .catch((err) => console.log(err));
  }, [productId]);

  useEffect(() => {
    setActiveImgIndex(0);
  }, [productId]);

  const handleQuantity = (type: 'inc' | 'dec') => {
    if (type === 'dec') {
      if (quantity > 1) setQuantity(quantity - 1);
    } else {
      setQuantity(quantity + 1);
    }
  };

  const handleAddToCart = () => {
    if (!chosenProducts) return;
    onAdd({
      _id: chosenProducts._id,
      quantity: quantity,
      name: chosenProducts.productName,
      price: getPrice(chosenProducts.productPrice),
      image: chosenProducts.productImages[0],
    });
  };

  if (!chosenProducts) return null;

  const getImagePath = (ele: string) =>
    ele ? `${serverApi}/${ele}` : '/img/default-product.jpg';

  return (
    <div className={'product-detail-page'}>
      <Container maxWidth="lg" className="product-detail-container">
        {/* ASOSIY BOSH BO'LIM */}
        <Box className={'product-main-wrapper'}>
          {/* GALEREYA BO'LIMI */}
          <Box className={'product-gallery-box'}>
            <Box className={'main-image-frame'}>
              <img
                src={getImagePath(chosenProducts.productImages[activeImgIndex])}
                alt={chosenProducts.productName}
              />
            </Box>
            <Box className={'thumbnail-list'}>
              {chosenProducts.productImages.map((img, idx) => (
                <Box
                  key={idx}
                  className={`thumbnail-item ${
                    activeImgIndex === idx ? 'active' : ''
                  }`}
                  onClick={() => setActiveImgIndex(idx)}
                >
                  <img src={getImagePath(img)} alt="thumbnail" />
                </Box>
              ))}
            </Box>
          </Box>

          {/* TAFSILOTLAR BO'LIMI */}
          <Box className={'product-info-box'}>
            <Box>
              <Typography className={'product-shop-name'}>
                {shop?.clientNick}
              </Typography>
              <Typography className={'product-title'}>
                {chosenProducts.productName}
              </Typography>

              <Box className={'rating-views-row'}>
                <Rating
                  defaultValue={2.5}
                  precision={0.5}
                  readOnly
                  sx={{
                    color: '#e0a96d',
                    '& .MuiRating-iconEmpty': {
                      color: 'rgba(212, 163, 115, 0.3)',
                    },
                  }}
                />
                <Box className={'views-count'}>
                  <RemoveRedEyeIcon sx={{ fontSize: 16 }} />
                  <span>{chosenProducts.productViews} views</span>
                </Box>
              </Box>

              <Typography className={'product-price'}>
                ${getPrice(chosenProducts.productPrice)}
              </Typography>

              <Typography className={'product-description'}>
                {chosenProducts.productDesc ?? 'NO description'}
              </Typography>
            </Box>

            {/* HARAKATLAR (MIQDOR VA BUTTONS) */}
            <Box className={'product-actions'}>
              <Box className={'quantity-box'}>
                <button
                  className={'quantity-btn'}
                  onClick={() => handleQuantity('dec')}
                >
                  <RemoveIcon sx={{ fontSize: 18 }} />
                </button>
                <span className={'quantity-value'}>{quantity}</span>
                <button
                  className={'quantity-btn'}
                  onClick={() => handleQuantity('inc')}
                >
                  <AddIcon sx={{ fontSize: 18 }} />
                </button>
              </Box>

              <Button
                variant="contained"
                className={'add-to-cart-btn'}
                startIcon={<ShoppingCartIcon />}
                onClick={handleAddToCart}
              >
                Add To Cart
              </Button>

              <Button
                sx={{
                  minWidth: '50px',
                  height: '50px',
                  borderRadius: '8px',
                  border: '1px solid rgba(212, 163, 115, 0.3)',
                  color: isFavorite ? '#ff5252' : '#e0a96d',
                  '&:hover': { borderBorder: '#e0a96d' },
                }}
                onClick={() => setIsFavorite(!isFavorite)}
              >
                {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </Button>
            </Box>
          </Box>
        </Box>

        {/* REVIEWS & SHARHLAR BO'LIMI */}
        <Box className={'product-tabs-section'}>
          <Typography className={'section-title'}>
            REVIEWS & FEEDBACK
          </Typography>

          <Stack gap={2}>
            {/* Mock Review 1 */}
            <Box className={'review-card'}>
              <Box className={'review-user-info'}>
                <img
                  src="/icons/default-user.svg"
                  alt="user"
                  className={'review-avatar'}
                />
                <Box>
                  <Typography className={'review-username'}>
                    Alexander Vance
                  </Typography>
                  <Typography className={'review-date'}>
                    August 24, 2026
                  </Typography>
                </Box>
              </Box>
              <Rating
                value={5}
                readOnly
                size="small"
                sx={{ color: '#e0a96d', mb: 1 }}
              />
              <Typography className={'review-text'}>
                The walnut wood finish is absolutely mesmerizing. Perfect fit
                for my Japandi interior setup! Exceptional build quality.
              </Typography>
            </Box>

            {/* Mock Review 2 */}
            <Box className={'review-card'}>
              <Box className={'review-user-info'}>
                <img
                  src="/icons/default-user.svg"
                  alt="user"
                  className={'review-avatar'}
                />
                <Box>
                  <Typography className={'review-username'}>
                    Elena Rostova
                  </Typography>
                  <Typography className={'review-date'}>
                    August 18, 2026
                  </Typography>
                </Box>
              </Box>
              <Rating
                value={4.5}
                readOnly
                size="small"
                sx={{ color: '#e0a96d', mb: 1 }}
              />
              <Typography className={'review-text'}>
                Minimalist and sleek. Fast delivery to Tashkent, Chilonzar as
                well. Highly recommended!
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Container>
    </div>
  );
}
