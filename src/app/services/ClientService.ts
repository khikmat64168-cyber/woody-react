import axios from 'axios';
import { serverApi } from '../../lib/config';
import { Product, ProductInquery } from '../../lib/types/product';
import { Input } from '@mui/material';
import {
  LoginInput,
  Client,
  ClientInput,
  ClientUpdateInput,
} from '../../lib/types/client';

class ClientService {
  private readonly path: string;
  constructor() {
    this.path = serverApi;
  }

  public async getTopUsers(): Promise<Client[]> {
    try {
      const url = this.path + '/client/top-users';
      const result = await axios.get(url);
      console.log('getTopUsers:', result);

      return result.data;
    } catch (err) {
      console.log('Error, getTopUsers:', err);
      throw err;
    }
  }

  public async getShop(): Promise<Client> {
    try {
      const url = this.path + '/client/shop';
      const result = await axios.get(url);
      console.log('getShop:', result);

      const shop: Client = result.data;

      return shop;
    } catch (err) {
      console.log('Error, getShop:', err);
      throw err;
    }
  }

  public async signup(input: ClientInput): Promise<Client> {
    try {
      const url = this.path + '/client/signup';
      const result = await axios.post(url, input, { withCredentials: true });
      console.log('signup:', result);

      const client: Client = result.data.client;
      console.log('client:', client);

      localStorage.setItem('clientData', JSON.stringify(client));

      return client;
    } catch (err) {
      console.log('Error signup, :', err);
      throw err;
    }
  }

  public async login(input: LoginInput): Promise<Client> {
    try {
      const url = this.path + '/client/login';
      const result = await axios.post(url, input, { withCredentials: true });
      console.log('login:', result);

      const client: Client = result.data.client;
      console.log('client:', client);

      localStorage.setItem('clientData', JSON.stringify(client));

      return client;
    } catch (err) {
      console.log('Error login, :', err);
      throw err;
    }
  }

  // public async updateClient(input: ClientUpdateInput): Promise<Client> {
  //   try {
  //     const formData = new FormData();
  //     formData.append('clientNick', input.clientNick || '');
  //     formData.append('clientPhone', input.clientPhone || '');
  //     formData.append('clientAddress', input.clientAddress || '');
  //     formData.append('clientDesc', input.clientDesc || '');
  //     if (input.clientImage) formData.append('clientImage', input.clientImage);

  //     const result = await axios.post(this.path + '/client/update', formData, {
  //       withCredentials: true,
  //     });
  //     console.log('updateClient:', result);

  //     const client: Client = result.data;
  //     localStorage.setItem('clientData', JSON.stringify(client));

  //     return client;
  //   } catch (err) {
  //     console.log('Error, updateClient:', err);
  //     throw err;
  //   }
  // }

  public async logout(): Promise<boolean> {
    try {
      const url = this.path + '/client/logout';
      const result = await axios.post(url, {}, { withCredentials: true });
      console.log('logout:', result);

      localStorage.removeItem('clientData');

      return result.data.logout;
    } catch (err) {
      console.log('Error logout, :', err);
      throw err;
    }
  }

  public async updateClient(input: ClientUpdateInput): Promise<Client> {
    try {
      const formData = new FormData();
      formData.append('clientNick', input.clientNick || '');
      formData.append('clientPhone', input.clientPhone || '');
      formData.append('clientAddress', input.clientAddress || '');
      formData.append('clientDesc', input.clientDesc || '');
      if (input.clientImage)
        formData.append('clientImage', input.clientImage as unknown as File);

      const result = await axios(`${serverApi}/client/update`, {
        method: 'POST',
        data: formData,
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log('updateClient : ', result);

      const client: Client = result.data;
      localStorage.setItem('clientData', JSON.stringify(client));
      return client;
    } catch (err) {
      console.log('Error Update Client :', err);
      throw err;
    }
  }
}
export default ClientService;
