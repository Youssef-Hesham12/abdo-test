import React, { useContext, useEffect, useState } from "react";
import { useForm, Watch } from "react-hook-form";
import * as zod from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { NavbarActiveItemContext } from "../../Contexts/NavbarActiveItemContext";
import { LoginTokenContext } from "../../Contexts/LoginTokenContext";

const schema = zod.object(
  {
    name: zod.string().nonempty("Name is Required").min(3, "min length is 3").max(10, "max length is 10"),
    email: zod.email("Invalid Email").nonempty("Email is required").regex(/^[\w-]{6,20}@[\w-]{4,12}.[\w]{2,12}$/, "Incorrect email format"),
    password: zod.string().nonempty("password is required").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "يجب ان تضمن كلمة السر على الاقل (حرف انجليزى كبير - حرف انجليزى صغير - رقم - علامة خاصة) بطول لا يقل عم 6 حروف"),
    rePassword: zod.string().nonempty("Field is required"),
    dateOfBirth: zod.string().refine((dateValue) => {
      const userDate = new Date(dateValue).getFullYear();
      const currentDate = new Date();
      
      return currentDate.getFullYear() - userDate >= 18
     }, "Invalid Date of birth"),
     // .transform((date) => {
     //   return `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`
     // }),
    
     gender: zod.enum(["male", "female"], "اتقى الله"),


  }
).refine((objData) => {
      return objData.password === objData.rePassword;
  }, {error: "Password and confirmation is not matched", path: ["rePassword"]});



export default function Register() {
  const {setItemPath} = useContext(NavbarActiveItemContext);
  const {loginToken} = useContext(LoginTokenContext);
  
  
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, getValues, setError, formState} = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(schema),
    mode: "onChange",
  });  

  //  function
  function submit(data) {
    // console.log(data);
    setIsLoading(true);
    
    const responce = axios.post('https://route-posts.routemisr.com/users/signup', data)
    .then((res) => {
      console.log(res.data);
      if(res.data.success){
        navigate("/login");
      }
      
    })
    .catch((err) => {
      // console.log(err.response);
      setApiError(err.response.data.message);      
      
    })
    .finally(() => {
      setIsLoading(false);
    });



    /*
    // if(data.password === data.rePassword)
    //   console.log('matched');
    
    // //call API
    // else
    //   console.log('not matched');
    
      // setError('rePassword', {message: ""})*/
  }

  //use Effect
  useEffect(() => {
    setItemPath("/register");
    
    //TODO Protect Path

  }, []);

  return (
    <>
      <h2 className="text-center text-3xl font-bold"> Register </h2>

      { apiError &&
        <p className="bg-red-300 font-bold p-2 m-3 rounded-md mx-auto w-[70%] text-center">{apiError}</p>
      }

      <form
        onSubmit={handleSubmit(submit)}
        className="max-w-md mx-auto my-3"
      >
        <div className="relative z-0 w-full mb-5 group">
          <input
            {...register("name"
              // , {
              //   required: {value: true, message: "مطلوب للعدالة"},
              //   minLength: {value: 3, message: "لا يسمح باقل من 3 احرف "},
              //   maxLength: {value: 20, message: "لا يسمح باكثر من 20 حرف "}

              // }
            )}
            type="text"
            id="name"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
            required
          />
          
          <label
            htmlFor="name"
            className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your Name
          </label>

          {
            formState.errors.name &&  formState.touchedFields.name && (
              <p className="bg-red-100 p-1 mt-1 rounded-lg text-center">
                {formState.errors.name?.message}
              </p>
            )
          }
        </div>

        <div className="relative z-0 w-full mb-5 group">
          <input
            {...register("email"
              // , {
              //   pattern: {value: /^[\w-]{6,20}@[\w-]{4,12}.[\w]{2,12}$/, message: "ايميل غير صالح"}
              // }
            )}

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
            {...register("password"
              // , {
              //   pattern: {
              //     value: /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/gm, 
              //     message: "يجب ان تضمن كلمة السر على الاقل (حرف انجليزى كبير - حرف انجليزى صغير - رقم - علامة خاصة) بطول لا يقل عم 6 حروف"
              //   },
          
              // }
            )}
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

        <div className="relative z-0 w-full mb-5 group">
          <input
            {...register("rePassword"
              // , {
              //   validate: (repass) => {                         
              //     return repass === getValues('password') ? true: "باسورد غير مطابق"                
              //   }
              // }
            )}
            type="password"
            id="rePassword"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="rePassword"
            className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Confirm Your password
          </label>

          {
            formState.errors.rePassword &&
            <p className="bg-red-100 p-1 mt-1 rounded-lg text-center">
              {formState.errors.rePassword?.message}
            </p>
          }
        </div>

        <div className="relative z-0 w-full mb-5 group">
          <input
            {...register("dateOfBirth"
              // , {
                // valueAsDate: true,
              //   validate: (value) => {
              //     const currentDate = new Date();
              //     const userBirth = new Date(value);
                  
              //     return currentDate.getFullYear() - userBirth.getFullYear() > 17? true:"اصغر من 18 عام لايجوز"
              //   }
              // }
            )}
            type="date"
            id="dateOfBirth"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="dateOfBirth"
            className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your Birthdate
          </label>

          {
            formState.errors.dateOfBirth &&
            <p className="bg-red-100 p-1 mt-1 rounded-lg text-center">
              {formState.errors.dateOfBirth?.message}
            </p>
          }
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center ">
            <input
              {...register("gender"
                // , {
                //   pattern: {value: /^(male|female)$/, message: "نوعين بس يا قوم لوط -استغفر الله العظيم"}
                // }
              )}     
              id="male"
              type="radio"
              name="gender"
              defaultValue="male"
              className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
              defaultChecked
            />
            <label
              htmlFor="male"
              className="select-none ms-2 text-sm font-medium text-heading"
            >
              Male
            </label>
          </div>

          <div className="flex items-center">
            <input
              id="female"
              type="radio"
              name="gender"
              defaultValue="female"
              className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
              defaultChecked
            />
            <label
              htmlFor="female"
              className="select-none ms-2 text-sm font-medium text-heading"
            >
              Female
            </label>
          </div>
          {
            formState.errors.gender &&
            <> 
              <br/> 
              <p className="bg-red-100 p-1 mt-1 rounded-lg text-center">
                {formState.errors.gender?.message}
              </p>
            </>
          }
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="text-white disabled:bg-black disabled:text-white disabled:cursor-wait bg-slate-600 w-full my-3 rounded-md cursor-pointer hover:bg-slate-700 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          {isLoading? "Loading....": "Register"}
        </button>
      </form>
    </>
  );
}
