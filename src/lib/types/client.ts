import { ClientStatus, ClientType, ClientGender } from '../enums/client.enum';

export interface Client {
  // #define — Member.service.ts, restaurant.controller.ts, members.ts da ishlatiladi
  _id: string;
  clientType: ClientType;
  clientStatus?: ClientStatus;
  clientNick: string;
  clientPhone: string;
  clientPassword?: string;
  clientAddress?: string;
  clientDesc?: string;
  clientImage?: string;
  clientPoints: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientInput {
  // #define — processSignup da req.body tipi sifatida ishlatiladi
  clientType?: ClientType;
  clientStatus?: ClientStatus;
  clientNick: string;
  clientPhone: string;
  clientPassword: string;
  clientAddress?: string;
  clientDesc?: string;
  clientImage?: string;
  clientPoints?: number;
  clientGender: ClientGender;
}

export interface LoginInput {
  // #define — processLogin da req.body tipi sifatida ishlatiladi
  clientNick: string;
  clientPassword: string;
}

export interface ClientUpdateInput {
  clientNick?: string;
  clientPhone?: string;
  clientPassword?: string;
  clientAddress?: string;
  clientDesc?: string;
  clientImage?: string;
}
