import React from 'react'
import { ThreeCircles } from 'react-loader-spinner'

export default function Loading({height_class="min-h-screen", text="Posts"}) {
  return (
    <div className={`w-full flex justify-center items-center gap-2 ${height_class}`}>
        <ThreeCircles
            visible={true}
            height="100"
            width="100"
            color="#51A2FF"
            ariaLabel="three-circles-loading"
            wrapperStyle={{}}
            wrapperClass=""
        />

        <h4>Loading {text} .....</h4>
    </div>
  )
}
