import React, { useState ,useRef }  from 'react'
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Avatar,
  Divider,
  Textarea
} from "@heroui/react";
import { useForm } from 'react-hook-form';
import { LuImagePlus } from 'react-icons/lu';
import { FcRemoveImage } from "react-icons/fc";
import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ImSpinner9 } from "react-icons/im";
import {Alert} from "@heroui/alert";
import { IoClose } from "react-icons/io5";
import { useToaster } from 'react-hot-toast';
import { toast } from 'react-toastify';

export default function CreatePost() {
    const {isOpen, onOpen, onOpenChange, onClose} = useDisclosure();
    const [imagePreview, setImagePreview] = useState(false);
    const query = useQueryClient();

    const imgPreviewRef = useRef(null);

    const {register, reset, handleSubmit } = useForm({
        defaultValues: {
            body: "",
            image: "",
        }
    })

    let createPostFormData = new FormData();

    function handleCreatePostImagePreview(e){
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }

    function CreatePost(){
        return axios.post(`https://route-posts.routemisr.com/posts`, createPostFormData, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("LoginUserToken")}`
            }
        })
    }

    const {isPending, mutate} = useMutation({
        mutationFn: CreatePost,
        onSuccess: () => {
            // console.log("success")
            createPostFormData = new FormData();
            reset();
            setImagePreview(false);
            query.invalidateQueries(["GetHomePagePosts"]);
            onClose();
            toast.success('🦄 post Created successfully', {position: "bottom-right"});
        },
        onError: (err) => {
            console.log("error", err.response);
            toast.error('mmm... somthing went wrong please try again later', {position: "bottom-right"});
        }
    });

    function handleCreatePost(values){
        if(!values.body && !values.image[0]) return;

        // console.log(values);
        
        values.body && createPostFormData.append("body", values.body);
        values.image[0] && createPostFormData.append("image", values.image[0]);
        
        mutate();
    }

    function handleRemovePreview(){
        setImagePreview(false);
        imgPreviewRef.current.value = "";
        
    }
    
  return (
    <>
        <div className='bg-white border-1 border-slate-400 sm:w-1/2 md:w-2/3 mx-auto p-2 rounded-lg cursor-pointer' >
            <div className='w-full flex justify-between items-center'>
                <Avatar size="md" src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
                
                <p className='w-8/9 bg-slate-200 rounded-lg p-3 m-1 text-slate-600 hover:font-bold transition-all cursor-pointer' onClick={() => {onOpen()}}>
                    Do You have an idea or no brain?
                </p>
            </div>
        </div>

        {isPending?
            <div className="flex items-center justify-center w-full sm:w-1/2 md:w-2/3 mx-auto p-2 rounded-lg cursor-wait">
                <div className="flex flex-col w-full">
                    <div key="secondary" className="w-full flex items-center my-3">
                        <Alert color="secondary" title={`Creating Post.......... `} />
                    </div>
                </div>
            </div>
        :
            null
        }

        <Modal isOpen={isOpen} onOpenChange={onOpenChange} className="block w-full">
            <ModalContent>
            {(onClose) => (
                <>
                <ModalHeader className="flex flex-col gap-1 w-full">Create Post</ModalHeader>
                <ModalBody  className="block w-full">
                    <form onSubmit={handleSubmit(handleCreatePost)} id='createPostForm' className="block mx-auto" >
                        <Textarea
                            {...register("body")}
                            classNames="w-8/9 block mx-auto"
                            className="max-w-xs"
                            labelPlacement="outside"
                            placeholder="Enter your description"
                        />

                        <div className={`flex items-center gap-1.5 ${imagePreview? 'justify-between': 'justify-end'} px-2 my-2`}>
                            {imagePreview &&
                            <div className='relative'>
                                <img src={imagePreview}/>
                                {/* <div className='absolute text-2xl cursor-pointer bg-slate-700 hover:bg-red-500 text-white top-0 right-0' onClick={handleRemovePreview}>
                                    <IoClose />
                                </div> */}
                            </div>
                            }
            
                            <div className='flex gap-1.5 items-center'>
                                <label htmlFor={`createPostImage`} 
                                    className="p-1 bg-slate-600 text-white hover:bg-slate-300 hover:text-slate-700 
                                        transition-all h-full! rounded-lg cursor-pointer flex justify-center items-center" 
                                    title="pick an image">
                                    <LuImagePlus />
                                </label>

                                <label color="default" className='p-1 bg-slate-300 hover:bg-slate-400 text-slate-700 
                                    transition-all h-full! rounded-lg cursor-pointer flex justify-center items-center'
                                    onClick={() => {
                                        reset();
                                        setImagePreview(false)
                                    }}
                                    title='Reset'
                                >
                                    <FcRemoveImage />
                                </label>
                            </div>                                

                        </div>
                        
                        <input {...register("image")} id={`createPostImage`} type="file" accept= 'image/*' hidden onInput={handleCreatePostImagePreview}/>
                    </form>

                    <Divider />


                </ModalBody>
                <ModalFooter>
                    {/* <Button color="danger" variant="light" onPress={() => {reset(); setImagePreview(false)}}>
                        Reset
                    </Button> */}
                    {isPending?
                        <Button color="light" isDisabled ={isPending}  
                            className='disabled:cursor-wait disabled:bg-slate-700 disabled:text-slate-200'>
                            <ImSpinner9 className="animate-spin"/>
                        </Button>
                        :
                        <Button type='submit' form='createPostForm' color="primary" >
                            Create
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
