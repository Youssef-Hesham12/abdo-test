import { Button, Divider } from '@heroui/react'
import React from 'react'

const alImage = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";

export default function PostComment({comment}) {

    //dates
    let topComDate = new Date(); 

    topComDate = new Date(comment.createdAt);
    
    // if(!comment.content && !comment.image)
    //     return
    
    return (
    <>            
        <div className="sm:w-1/2 md:w-2/3 mx-auto mb-2 flex justify-start ">
            {/* comment */}
            <div className="flex mx-auto justify-between items-center w-9/10 gap-0 border-b-1.5 border-x-1.5 border-slate-200 bg-slate-100 overflow-hidden rounded-b-lg">
                <div className="w-2/12 flex justify-center items-center mx-0 h-full">
                    <img
                    alt={comment.commentCreator.name}
                    className="bg-blue-400 w-1/2 aspect-square rounded-4xl"
                    src={comment.commentCreator.photo}
                    onError={(e) => {e.target.src = alImage}}
                    />
                </div>

                {/* comment */}
                <div className="ms-2 h-5/5 w-10/12 mx-0 p-1">
                    <h3 className='font-bold my-0 py-0'>{comment.commentCreator.name}</h3>
                    
                    <Divider className="mt-1 mb-2" />

                    {comment.content && <p className="bg-white rounded-md px-2 my-1">{comment.content}</p>}
                    {/* TODO View Image */}
                    {comment.image && <>
                        <div className='h-60 overflow-hidden flex justify-center items-center'>
                            <img className="w-full max-h-full rounded-md my-2 object-scale-down flex justify-center items-center" src={comment.image} alt={comment.content || 'no comment'}/>
                        </div>
                    </>}
                    
                    
                    <div className="flex justify-between items-center w-full">
                    <span className="text-slate-400 text-xs">{`${topComDate.getMonth()+1}-${topComDate.getDate()} 
                        ${topComDate.toLocaleTimeString('en-US', { 
                        hour: 'numeric', 
                        minute: '2-digit', 
                        hour12: true 
                        })}`}
                    </span>

                    <div className="">
                        <Button className="w-2/4 h-fit" color="default" variant="light"> 💭 </Button>
                        <Button className="w-2/4 h-fit" color="default" variant="light"> 💙 ({comment.likes.length}) </Button>
                    </div>
                    </div>

                </div>
            </div>
        </div>
    </>
  )
}
