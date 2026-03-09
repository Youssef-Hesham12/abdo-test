import React, { useContext, useEffect, useState } from 'react'
import Profile from '../Profile/Profile'
import NavbarActiveItemContextProvider, { NavbarActiveItemContext } from '../../Contexts/NavbarActiveItemContext';
import axios from 'axios';
import Loading from '../Loading/Loading';
import MyAlert from '../MyAlert/MyAlert';
import Post from '../Post/Post';
import { useQuery } from '@tanstack/react-query';

import CreatePost from '../CreatePost/CreatePost';

export default function Home() {
  const {setItemPath} = useContext(NavbarActiveItemContext);
  
  function GetAllPosts(){
    return axios.get('https://route-posts.routemisr.com/posts', {
      headers: {
        authorization: `Bearer ${localStorage.getItem('LoginUserToken')}`
      }, 
      params: {
        // sort:"createdAt"
      } 
    })
  }

  const {data, isLoading, isError, error} = useQuery({
    queryKey: ["GetHomePagePosts"],
    queryFn: GetAllPosts,
    // refetchOnMount: true
    // retry: 2
    // retryDelay: 3000,
    // staleTime: 6000
    // gcTime: 4000
    
  });

   // if(!isLoading && !isError && data){
  //   console.log(data.data.data.posts);
  // }

  useEffect(() => {
    setItemPath("/home");
  }, []);
  
  
  
  if(isLoading) 
    return <Loading />

  if(isError)
    return <div className='min-h-2/5 w-full flex justify-center items-center'>
      <MyAlert message={'Somthing Went wrong, please try again later'}/>
    </div>

  return <>
    <CreatePost />

    {data.data.data.posts.map((post) => <Post key={post.id} post={post}/>)}
  </>
  
}
