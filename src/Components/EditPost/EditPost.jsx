import React, { useState } from 'react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Checkbox,
  Input,
  Link,
} from "@heroui/react";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { LuImagePlus } from 'react-icons/lu';
import { ImSpinner9 } from 'react-icons/im';


export default function EditPost({isOpen, onOpenChange, postId, reloadKey, body = null, imgSrc = null}) {   
    const {onOpen, onClose} = useDisclosure();
    const [imagePreview, setImagePreview] = useState(imgSrc);
    const updatePostFormData = new FormData();
    const query = useQueryClient();

    const {register, handleSubmit} = useForm({
        defaultValues:{
            body: body? body: "",
            image: ""
        }
    });
    
    function handleEditPost(values){
        // console.log(values);
        if(!values.body && !values.image[0]) return;

        // console.log(values);
        
        values.body && updatePostFormData.append("body", values.body);
        values.image[0] && updatePostFormData.append("image", values.image[0]);        
        
        mutate();
    }

    function UpdatePost(){
        return axios.put(`https://route-posts.routemisr.com/posts/${postId}`, updatePostFormData, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('LoginUserToken')}`
            }
        })
    }

    function handleCreatePostImagePreview(e){
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }

    const {mutate, isPending} = useMutation({
        mutationFn: UpdatePost,
        onSuccess: () => {
            query.invalidateQueries(reloadKey);
            toast.success('post Udated successfully', {position: "bottom-right"});
            
        },
        onError: (err) => {            
            toast.error('mmm... somthing went wrong please try again later', {position: "bottom-right"});
        },
        onSettled: () => {
            onClose();
            
        }
    });





  return (
    <>
      <Modal isOpen={isOpen} placement="top-center" onOpenChange={onOpenChange} size="4xl">
        <ModalContent>
          {() => (
            <>
              <ModalHeader className="flex flex-col gap-1">Edit post</ModalHeader>
              <ModalBody>
                <form id={`editPostForm ${postId}`} onSubmit={handleSubmit(handleEditPost)}>
                    <Input
                        {...register("body")}
                        label="Post Body"
                        placeholder="Write what are in your mind..."
                        className='rounded-lg p-1 border-1 border-slate-700'
                    />                        
                    
                        
                    <label htmlFor={`editePostImage`} 
                        className="p-1 my-2 bg-slate-600 text-white hover:bg-slate-300 hover:text-slate-700 
                            transition-all h-full! rounded-lg cursor-pointer flex justify-center items-center" 
                        title="pick an image">
                        <LuImagePlus />
                    </label>

                    {
                        imagePreview &&
                        <div className='relative'>
                            <img src={imagePreview} className='rounded-lg'/>
                        </div>
                            
                    }
                       
                    <input {...register("image")} id={`editePostImage`} type="file" accept= 'image/*' hidden onInput={handleCreatePostImagePreview}/>


                </form>
                
              </ModalBody>

              <ModalFooter>
                {isPending?
                    <Button color="light" isDisabled ={isPending}  
                        className='disabled:cursor-wait disabled:bg-slate-700 disabled:text-slate-200'>
                        <ImSpinner9 className="animate-spin"/>
                    </Button>
                    :
                    <Button type='submit' color="primary" form={`editPostForm ${postId}`}>
                        Update
                    </Button>
                }
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  )
}
