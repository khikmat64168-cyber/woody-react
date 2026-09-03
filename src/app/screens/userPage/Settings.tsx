import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import Button from '@mui/material/Button';
import { useGlobals } from '../../hooks/useGlobals';
import { T } from '../../../lib/types/common';
import { ClientUpdateInput } from '../../../lib/types/client';
import ClientService from '../../services/ClientService';
import { Messages, serverApi } from '../../../lib/config';
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
  sweetTopSuccessAlert,
} from '../../../lib/sweetAlert';

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [clientImage, setClientImage] = useState<string>(
    authMember?.clientImage
      ? `${serverApi}/${authMember.clientImage}`
      : '/icons/default-user.svg',
  );

  // const [clientImage, setClientImage] = useState<File | null>(null);
  const [clientUpdateInput, setClientUpdateInput] = useState<ClientUpdateInput>(
    {
      clientNick: authMember?.clientNick ?? '',
      clientPhone: authMember?.clientPhone ?? '',
      clientAddress: authMember?.clientAddress ?? '',
      clientDesc: authMember?.clientDesc ?? '',
      clientImage: authMember?.clientImage ?? '',
    },
  );

  /** HANDLERS **/
  const handleImageViewer = (e: T) => {
    const file = e.target.files?.[0];
    console.log('file:', file);
    const fileType = file.type,
      validateImageType = ['image/jpg', 'image/jpeg', 'image/png'];

    if (!validateImageType.includes(fileType)) {
      sweetErrorHandling(Messages.error5).then();
    } else {
      if (file) {
        clientUpdateInput.clientImage = file;
        setClientUpdateInput({ ...clientUpdateInput });
        setClientImage(URL.createObjectURL(file));
      }
    }
  };

  const clientNickHandler = (e: T) => {
    clientUpdateInput.clientNick = e.target.value;
    setClientUpdateInput({ ...clientUpdateInput, clientNick: e.target.value });
  };

  const clientPhoneHandler = (e: T) => {
    clientUpdateInput.clientPhone = e.target.value;
    setClientUpdateInput({ ...clientUpdateInput, clientPhone: e.target.value });
  };

  const clientAddressHandler = (e: T) => {
    clientUpdateInput.clientAddress = e.target.value;
    setClientUpdateInput({
      ...clientUpdateInput,
      clientAddress: e.target.value,
    });
  };

  const clientDescHandler = (e: T) => {
    clientUpdateInput.clientDesc = e.target.value;
    setClientUpdateInput({ ...clientUpdateInput, clientDesc: e.target.value });
  };

  const handleSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (
        clientUpdateInput.clientNick === '' ||
        clientUpdateInput.clientPhone === '' ||
        clientUpdateInput.clientAddress === '' ||
        clientUpdateInput.clientDesc === ''
      ) {
        throw new Error(Messages.error3);
      }
      const client = new ClientService();
      const result = await client.updateClient(clientUpdateInput);

      setAuthMember(result);

      await sweetTopSmallSuccessAlert('Modified Successfully !', 700);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  // // Rasm ko'rinishi: yangi tanlangan bo'lsa - o'sha, bo'lmasa - saqlangani, bo'lmasa - default
  // const imagePath = clientImage
  //   ? URL.createObjectURL(clientImage)
  //   : authMember?.clientImage
  //     ? `${serverApi}/${authMember.clientImage}`
  //     : '/icons/default-user.svg';

  // const handleSubmitButton = async () => {
  //   try {
  //     const input: ClientUpdateInput = { ...clientUpdate };
  //     if (clientImage) (input as any).clientImage = clientImage;

  //     const client = new ClientService();
  //     const result = await client.updateClient(input);

  //     setAuthMember(result);
  //     await sweetTopSuccessAlert('Modified successfully!', 700);
  //   } catch (err) {
  //     console.log(err);
  //     sweetErrorHandling(err).then();
  //   }
  // };

  return (
    <Box className={'settings'}>
      <Box className={'client-media-frame'}>
        <img src={clientImage} className={'mb-image'} alt="user" />
        <div className={'media-change-box'}>
          <span>Upload image</span>
          <p>JPG, JPEG, PNG formats only!</p>
          <div className={'up-del-box'}>
            <Button component="label" onChange={handleImageViewer}>
              <CloudDownloadIcon />
              <input
                type="file"
                hidden
                accept="image/jpeg, image/jpg, image/png"
              />
            </Button>
          </div>
        </div>
      </Box>
      <Box className={'input-frame'}>
        <div className={'long-input'}>
          <label className={'spec-label'}>Username</label>
          <input
            className={'spec-input mb-nick'}
            type="text"
            placeholder={authMember?.clientNick}
            value={clientUpdateInput.clientNick}
            name="clientNick"
            onChange={clientNickHandler}
          />
        </div>
      </Box>
      <Box className={'input-frame'}>
        <div className={'short-input'}>
          <label className={'spec-label'}>Phone</label>
          <input
            className={'spec-input mb-phone'}
            type="text"
            placeholder={authMember?.clientPhone ?? 'no phone'}
            value={clientUpdateInput.clientPhone}
            name="clientPhone"
            onChange={clientPhoneHandler}
          />
        </div>
        <div className={'short-input'}>
          <label className={'spec-label'}>Address</label>
          <input
            className={'spec-input  mb-address'}
            type="text"
            placeholder={
              authMember?.clientAddress
                ? authMember?.clientAddress
                : 'no address'
            }
            value={clientUpdateInput.clientAddress}
            name="clientAddress"
            onChange={clientAddressHandler}
          />
        </div>
      </Box>
      <Box className={'input-frame'}>
        <div className={'long-input'}>
          <label className={'spec-label'}>Description</label>
          <textarea
            className={'spec-textarea mb-description'}
            placeholder={
              authMember?.clientAddress
                ? authMember?.clientAddress
                : 'no description'
            }
            value={clientUpdateInput.clientDesc}
            name="clientDesc"
            onChange={clientDescHandler}
          />
        </div>
      </Box>
      <Box className={'save-box'}>
        <Button variant={'contained'} onClick={handleSubmitButton}>
          Save
        </Button>
      </Box>
    </Box>
  );
}
