import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
// import { axios } from 'axios';
import axios from 'axios';
import { useQuery,} from '@tanstack/react-query'
import Loading from '../Loading/Loading';
import Post from '../Post/Post';
import MyAlert from '../MyAlert/MyAlert';

export default function PostDetails() {
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState(null);
    const [isPostLoading, setIsPostLoading] = useState(true);
    const [areCommentsLoading, setAreCommentsLoading] = useState(true);
    const {id} = useParams();

    function GetPost(){
        return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
            headers: {Authorization: `Bearer ${localStorage.getItem('LoginUserToken')}`,
        }});
    }
    
    const {isError, error, isLoading, data, isFetching, isFetched} = useQuery({
            queryKey: ['PostDetails', id],
            queryFn: GetPost,
    })
    
  if(isLoading)
    return <Loading text={"post"}/> 

  if(isError)
    return <MyAlert message="Can't get Post"/>

  return <>
    <Post post={data.data.data.post} viewAllComments/>

  </>

}
