import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import NotFound from './Components/NotFound/NotFound';
import LoginTokenContextProvider from './Contexts/LoginTokenContext';
import NavbarActiveItemContextProvider from './Contexts/NavbarActiveItemContext';
import { HeroUIProvider } from '@heroui/system';
import Profile from './Components/Profile/Profile';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import PostDetails from './Components/PostDetails/PostDetails';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Query } from './../node_modules/@tanstack/query-core/src/query';
import { ToastContainer, toast } from 'react-toastify';


const routes = createBrowserRouter([
  {path: "", element: <Layout />, children: [
    {index: true, element: <ProtectedRoute><Home /></ProtectedRoute>},
    {path: "home", element: <ProtectedRoute><Home /></ProtectedRoute>},
    {path: "profile", element: <ProtectedRoute><Profile /></ProtectedRoute>},
    {path: "post/:id", element: <ProtectedRoute><PostDetails /></ProtectedRoute>},

    //no need for token
    {path: "login", element: <ProtectedRoute requireToken={false}><Login /></ProtectedRoute>},
    {path: "register", element: <ProtectedRoute requireToken={false}><Register /></ProtectedRoute>},
    {path: "*", element: <NotFound />},

  ]}
]);

const client = new QueryClient();

export default function App() {
  return (
    <>
    <QueryClientProvider client={client}>
      <HeroUIProvider>
        <NavbarActiveItemContextProvider>
          <LoginTokenContextProvider>
            <RouterProvider router={routes}></RouterProvider>
            <ToastContainer />
          </LoginTokenContextProvider>
        </NavbarActiveItemContextProvider>
      </HeroUIProvider>
    </QueryClientProvider>

    </>
  )
}
