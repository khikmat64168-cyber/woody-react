import React, { ReactNode, useState } from 'react';
import Cookies from 'universal-cookie';
import { Client } from '../../lib/types/client';
import { GlobalContext } from '../hooks/useGlobals';

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const cookies = new Cookies();
  if (!cookies.get('accessToken')) localStorage.removeItem('clientData');

  const [authMember, setAuthMember] = useState<Client | null>(
    localStorage.getItem('clientData')
      ? JSON.parse(localStorage.getItem('clientData') as string)
      : null,
  );

  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  console.log('======verify=====');
  return (
    <GlobalContext.Provider
      value={{ authMember, setAuthMember, orderBuilder, setOrderBuilder }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider; // kichik amallarni bajarish uchun storage ,,react store kabi mukammal emas