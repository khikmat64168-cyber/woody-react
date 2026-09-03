import React, { useEffect } from 'react';
import Statistics from './Statistics';
import PopularFurnitures from './PopularFurnitures';
import NewFurnitures from './NewFurnitures';
import Advertisement from './Advertisement';
import ActiveUsers from './ActiveUsers';
import Events from './Events';
import { useDispatch } from 'react-redux';
import { Dispatch } from '@reduxjs/toolkit';
import { createSelector } from 'reselect';
import { setNewFurnitures, setPopularFurnitures, setTopUsers } from './slice';
import { retrievePopularFurnitures } from './selector';
import { Product } from '../../../lib/types/product';
import { create } from 'domain';
import ProductService from '../../services/ProductService';
import { ProductCollection } from '../../../lib/enums/product.enum';
import '../../../css/home.css';
import ClientService from '../../services/ClientService';
import { Client } from '../../../lib/types/client';

/** REDUX SLICE & SELECTOR */

const actionDispatch = (dispatch: Dispatch) => ({
  setPopularFurnitures: (data: Product[]) =>
    dispatch(setPopularFurnitures(data)),
  setNewFurnitures: (data: Product[]) => dispatch(setNewFurnitures(data)),
  setTopUsers: (data: Client[]) => dispatch(setTopUsers(data)),
});

export default function HomePage() {
  const { setPopularFurnitures, setNewFurnitures, setTopUsers } =
    actionDispatch(useDispatch());

  console.log(process.env.REACT_APP_API_URL);
  // Selector : Store => Data
  useEffect(() => {
    // Backend server data request => Data
    const product = new ProductService();
    product
      .getProducts({
        page: 1,
        limit: 4,
        order: 'productViews',
        productCollection: ProductCollection.BED,
        length: 0,
      })
      .then((data) => {
        console.log('data passed here:', data);
        setPopularFurnitures(data);
      })
      .catch((err) => console.log(err));

    product
      .getProducts({
        page: 1,
        limit: 4,
        order: 'createdAt',
        productCollection: ProductCollection.BED,
        length: 0,
      })
      .then((data) => {
        setNewFurnitures(data);
      })
      .catch((err) => console.log(err));

    const client = new ClientService();
    client
      .getTopUsers()
      .then((data) => {
        setTopUsers(data);
      })
      .catch((err) => console.log(err));

    //slice : backenddan kelgan Data => store
    //@ts-ignore

    // setPopularFurnitures(result);
  }, []);

  return (
    <div className={'homepage'}>
      <Statistics />
      <PopularFurnitures />
      <NewFurnitures />
      {/* <Advertisement /> */}
      <ActiveUsers />
      <Events />
    </div>
  );
}
