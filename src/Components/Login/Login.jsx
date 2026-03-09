import React, { useContext, useEffect, useState } from "react";
import { useForm, Watch } from "react-hook-form";
import * as zod from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { NavbarActiveItemContext } from "../../Contexts/NavbarActiveItemContext";
import { LoginTokenContext } from '../../Contexts/LoginTokenContext';

const schema = zod.object(
  {
    email: zod.email("Invalid Email").nonempty("Email is required").regex(/^[\w-]{6,20}@[\w-]{4,12}.[\w]{2,12}$/, "Incorrect email format"),
    password: zod.string().nonempty("password is required").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "يجب ان تضمن كلمة السر على الاقل (حرف انجليزى كبير - حرف انجليزى صغير - رقم - علامة خاصة) بطول لا يقل عم 6 حروف"),
    
  });

export default function Register() {
  const {setItemPath} = useContext(NavbarActiveItemContext);
  const {loginToken, SetLoginToken} = useContext(LoginTokenContext);
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, getValues, setError, formState} = useForm({
    defaultValues: {
      email: "",
      password: ""
    },
    resolver: zodResolver(schema),
    mode: "onSubmit",
  });  

  //  function
  function login(data) {
    setIsLoading(true);


    
    const responce = axios.post('https://route-posts.routemisr.com/users/signin', data)
    .then((res) => {
      
      if(res.data.success){
        localStorage.setItem('LoginUserToken', res.data.data.token);
        SetLoginToken(res.data.data.token);
        navigate("/");
      }
      
    })
    .catch((err) => {
      // console.log(err.response.data.message);
      setApiError(err.response.data.message);
    })
    .finally(() => {
      setIsLoading(false);
    });
  }

  //use Effect
  useEffect(() => {
    setItemPath("/login");

    //TODO Protect Path

  }, []);

  return (
    <>
      <h2 className="text-center text-3xl font-bold"> Login </h2>

      { apiError &&
        <p className="bg-red-300 font-bold p-2 m-3 rounded-md mx-auto w-[70%] text-center">{apiError}</p>
      }

      <form
        onSubmit={handleSubmit(login)}
        className="max-w-md mx-auto my-3"
      >
        <div className="relative z-0 w-full mb-5 group">
          <input
            {...register("email")}

            type="email"
            id="email"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="email"
            className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your Email
          </label>
          {
            formState.errors.email &&
            <p className="bg-red-100 p-1 mt-1 rounded-lg text-center">
              {formState.errors.email?.message}
            </p>
          }
        </div>

        <div className="relative z-0 w-full mb-5 group">
          <input
            {...register("password")}
            type="password"
            id="password"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="password"
            className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your password
          </label>

          {
            formState.errors.password &&
            <p className="bg-red-100 p-1 mt-1 rounded-lg text-center">
              {formState.errors.password?.message}
            </p>
          }
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="text-white disabled:bg-black disabled:text-white disabled:cursor-wait bg-blue-500 w-full my-3 rounded-md cursor-pointer hover:bg-blue-700 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          {isLoading? "Loading....": "Login"}
        </button>
      </form>
    </>
  );
}
