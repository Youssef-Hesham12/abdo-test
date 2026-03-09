import {Card, CardHeader, CardBody, CardFooter, Divider, Link, Image, image, Button, Input} from "@heroui/react";
import { useNavigate } from 'react-router-dom';
import PostComment from "../PostComment/PostComment";
import { Query, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {useContext, useRef, useState} from "react"
import Loading from "../Loading/Loading";
import { LuImagePlus } from "react-icons/lu";
import { FaTelegramPlane } from "react-icons/fa";
import CreateComment from './../CreateComment/CreateComment';
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";
import { PiDotsThreeOutlineVerticalBold } from "react-icons/pi";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownSection, cn, DropdownItem} from "@heroui/react";
import { LoginTokenContext } from './../../Contexts/LoginTokenContext';
import { toast } from "react-toastify";
import EditPost from "../EditPost/EditPost";
import {  useDisclosure } from "@heroui/react";



const alImage = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";

export default function Post({post, viewAllComments = false}) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();

  const {logedUserId, loginToken} = useContext(LoginTokenContext);
  
  const navigate = useNavigate();
  const query = useQueryClient();
  let reloadKey = viewAllComments? ["postComments", post.id]: ["GetHomePagePosts"];

  //destructing post
  const {user, body, createdAt, id, likesCount, sharesCount, commentsCount, topComment, image} = post;
  const {name, photo, _id} = user;
  const postDate = new Date(createdAt);    

  function getAllComments(){
    return axios.get(`https://route-posts.routemisr.com/posts/${post.id}/comments`, { headers: {
      Authorization: `Bearer ${localStorage.getItem('LoginUserToken')}`
    }})
  }
  
  
  const {data, isLoading, isError, isFetched, isFetching, error} = useQuery({
    queryKey: ["postComments", post.id],
    queryFn: getAllComments,
    enabled: viewAllComments,
    
  });


  function likeUnlikePost(){
    return axios.put(`https://route-posts.routemisr.com/posts/${id}/like`, {}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('LoginUserToken')}`
      }
    });
  }

  function deletePost(){
    return axios.delete(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('LoginUserToken')}`
      }
    });
  }


  const{isPending, mutate: likeMutate} = useMutation({
    mutationFn: likeUnlikePost,
    onSuccess: () => {
      query.invalidateQueries(reloadKey);
      toast.success('like Stored successfully', {position: "bottom-right"});
      
    },
    onError: (err) =>{
      console.log('error');
      toast.error('mmm .... somthing went wrong no like was stored', {position: "bottom-right"});
      
    }

  });
  
  const{isPending: deletePostPending, mutate: deletePostMutate} = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      toast.error('post deleted successfully', {position: "bottom-right"});
      navigate("/");
      query.invalidateQueries(reloadKey);

    },
    onError: (err) =>{
      console.log('error');
      toast.error('mmm .... somthing went wrong no like was stored', {position: "bottom-right"});
      
    }

  });



    // console.log("loading ==> ", isLoading);
    // console.log("fetched ==> ", isFetched);
    // console.log("fetching ==> ", isFetching);
    // console.log("isError ==> ", isError);
    // console.log("error ==> ", error);

    // if(isFetched)
    //   console.log("data ==> ", data.data.data.comments);


  if(!body && !image){ return}

  return (<>
    {/* {
      deletePostPending ? <Loading height_class={"h-50"} text={"Delete Post"}/>: */}
    
    {/* post */}
    <Card className={`sm:w-1/2 md:w-2/3 mx-auto mt-2 ${topComment && 'rounded-b-none!'}`}>
      <CardHeader className="flex gap-3 justify-between">
        <div className="flex gap-3">
          <img
            alt={name}
            height={40}
            className="rounded-md"
            src={photo}
            width={40}
            onError={(e) => {e.target.src = alImage}}
          />
          
          <div className="flex flex-col">
            <p className="text-md">{name}</p>
            <p className="text-small text-default-500">{`${postDate.getMonth()+1}-${postDate.getDate()} 
                  ${postDate.toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit', 
                    hour12: true 
                  })}`}</p>
          </div>
        </div>

        {logedUserId.user == _id && <div>
              <Dropdown>
                <DropdownTrigger>
                  <Button variant="bordered" className="py-0.5! px-0.5!">
                    <PiDotsThreeOutlineVerticalBold />
                  </Button>
                </DropdownTrigger>
                
                <DropdownMenu aria-label="Dropdown menu with description" variant="faded">
                  <DropdownSection showDivider title="Actions">
                    <DropdownItem
                      description="Edit Post"
                      startContent={<FaEdit />}
                      onPress={onOpen}
                    >
                      Edit
                    </DropdownItem>
                  </DropdownSection>

                  <DropdownSection title="Danger zone">
                    <DropdownItem
                      key="delete"
                      className="text-danger"
                      color="danger"
                      description="Permanently delete the post"
                      startContent={<FaTrash />}
                      onPress={() => {deletePostMutate()}}
                    >
                      Delete
                    </DropdownItem>
                  </DropdownSection>
                </DropdownMenu>
              </Dropdown>
          </div>
        }
      </CardHeader>

      <Divider />
      <CardBody>
        {body && <p className="">{body}</p>}
        
        {image && <img className="w-full rounded-md my-2" src={image} alt={body || 'no body'}/>}
      </CardBody>

      <Divider />
      <CardFooter>
        <div className="flex justify-between items-center gap-1 w-full">
            <Button className="w-2/4" color="default" variant="light"> ⤴ Share ({sharesCount}) </Button>
            <Button className="w-2/4" color="default" variant="light" onPress={() => {
              if(!viewAllComments) navigate(`/post/${id}`);
            }}> 💭 Comment ({commentsCount}) </Button>
            <Button className="w-2/4" color="default" variant="light" onPress={likeMutate}> 💙 Like ({likesCount}) </Button>
        </div>
      </CardFooter>

      <CreateComment postId={id} queryKey={viewAllComments? ["postComments", post.id]: ["GetHomePagePosts"]}/>

    </Card>

    {
      logedUserId.user == _id  && <EditPost isOpen={isOpen} onOpenChange={onOpenChange} body = {body} imgSrc = {image} postId={id} reloadKey={reloadKey}/>
    }
    
    {topComment && !viewAllComments && <PostComment comment={topComment}/>}


    {viewAllComments && !isLoading && data ? data.data.data.comments.map((comment) => {
       return <PostComment comment={comment} key={comment._id}/>
      })
    :
      viewAllComments && <Loading height_class={"h-50"} text={"Comments"}/>
    }
    
    </>
  );
}
