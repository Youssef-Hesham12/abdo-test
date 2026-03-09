import React, { useContext, useEffect } from 'react'
import { NavbarActiveItemContext } from '../../Contexts/NavbarActiveItemContext';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { LuLoader } from 'react-icons/lu';
import Loading from './../Loading/Loading';
import { Alert } from '@heroui/react';
import MyAlert from '../MyAlert/MyAlert';


export default function Profile() {   
  const {setItemPath} = useContext(NavbarActiveItemContext);
  
  useEffect(() => {
    setItemPath('/profile');
  }, []);

  return<>
    <p>Profile</p>
  </>
  
}
