import React, { useState } from 'react'
import { Input } from '@heroui/react';
import { Divider } from '@heroui/react';
import { LuImagePlus } from 'react-icons/lu';
import { Button } from '@heroui/react';
import { FaTelegramPlane } from 'react-icons/fa';
import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { ImSpinner9 } from "react-icons/im";

export default function CreateComment({postId, queryKey}) { 
    const [imagePreview, setImagePreview] = useState(false);
    const query = useQueryClient();

    let formDataObject = new FormData();

    function handlecommentImagePreview(e){
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }

    function createComment(){
        return axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments`, formDataObject, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("LoginUserToken")}`
            }
        })
    }

    const {register, handleSubmit, reset} = useForm({
      defaultValues: {
        content: "",
        image: ""
      }
    })

    const {mutate, isPending} = useMutation({
        mutationFn: createComment,
        onSuccess: () => {
          // console.log("done");
          formDataObject = new FormData();
          setImagePreview(false);
          reset();
          query.invalidateQueries(queryKey);
        },
        onError: (err) => {console.log("Error", err.response)},
        onSettled: () => {
          // console.log("setteled")
        }
    });

    function handleCreatComment(values){
      if (!values.content && !values.image[0]) return;

      values.content && formDataObject.append("content", values.content);
      values.image[0] && formDataObject.append("image", values.image[0]);

      mutate();
    }

  return (
    <>
      <div className="w-6/7 mx-auto my-3">
          <form onSubmit={handleSubmit(handleCreatComment)} className="w-full block">
            <div className="rounded-lg rounded-t-xl p-0 bg-zinc-100 border-1 border-slate-200">
              <Input
                {...register("content")}
                placeholder="Add Comment"
              />

              <Divider />

              <div className={`flex items-center gap-1.5 ${imagePreview? 'justify-between': 'justify-end'} px-2 my-2`}>
                {imagePreview &&
                  <div>
                    <img src={imagePreview}/>
                  </div>
                }

                <div className="flex items-center gap-2">
                  <label htmlFor={`createCommentImage${postId}`} 
                    className="p-1 bg-slate-600 text-white hover:bg-slate-300 hover:text-slate-700 transition-all block h-full! rounded-lg cursor-pointer" 
                    title="pick an image">
                      <LuImagePlus />
                  </label>
                    
                  <Button type='submit' disabled={isPending} color="primary" variant="flat" title="send" size="sm" 
                    className='disabled:bg-slate-900 disabled:text-slate-100 disabled:cursor-progress'>
                    {
                      isPending
                      ?
                        <ImSpinner9  className='animate-spin'/>
                      :
                        <FaTelegramPlane />
                    }
                  </Button>
                </div>

              </div>
              
              <input {...register("image")} id={`createCommentImage${postId}`} type="file" accept= 'image/*' hidden onInput={handlecommentImagePreview}/>
            </div>
          </form>
      </div>
    </>
  )
}
