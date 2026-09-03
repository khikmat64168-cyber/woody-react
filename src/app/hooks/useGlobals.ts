import { createContext, useContext } from 'react';
import { Client } from '../../lib/types/client';

interface GlobalInterface {
  authMember: Client | null;
  setAuthMember: (client: Client | null) => void;

  orderBuilder: Date;
  setOrderBuilder: (date: Date) => void;
}

export const GlobalContext = createContext<GlobalInterface | undefined>(
  undefined,
);

export const useGlobals = () => {
  // useGlobals orqali boshqa yerda biz setAuthMember va AuthMember larni qabul qila olamiz
  //context orqali qabul qilamiz.
  const context = useContext(GlobalContext);
  if (context === undefined) throw new Error('useGlobals within Provider ');
  return context;
};
