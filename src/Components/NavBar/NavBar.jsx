import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/react";
import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { NavbarActiveItemContext } from "../../Contexts/NavbarActiveItemContext";
import { LoginTokenContext } from "../../Contexts/LoginTokenContext";


export default function NavBar() {
  const {itemPath} = useContext(NavbarActiveItemContext);
  const {loginToken, SetLoginToken} = useContext(LoginTokenContext);
  const navigate = useNavigate();


  const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuItems = [
      {path: "/home", Name: "Home", ForLoginUsers: true},
      {path: "/login", Name: "Login", ForLoginUsers: false},
      {path: "/register", Name: "Register", ForLoginUsers: false},
      
  ];  

  return (
    <Navbar className="bg-rose-600 text-white">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />

      {/* LOGO */}
      <NavbarBrand>
        <p className="font-bold text-inherit"><NavLink to='/'>HAMIDOBOOK</NavLink></p>
      </NavbarBrand>

      {/* <NavbarItem isActive>
        <Link aria-current="page" color="secondary" href="#"> */}

      <NavbarContent as="div" justify="end">
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          
        {menuItems.map((item, index) =>  item.ForLoginUsers == !!loginToken ?(
            <NavbarItem key={`${item.Name}-${index}`}>
              <NavLink color="foreground" to={item.path} className={`cursor-pointer ${item.path == itemPath? 'font-bold text-slate-700': 'text-white'}`}>
                {item.Name}
              </NavLink>
            </NavbarItem>
          )
          :
          null
        )
        }


        </NavbarContent>

        {loginToken &&
          <Dropdown placement="bottom-end" className="cursor-pointer">
            <DropdownTrigger>
              <Avatar
                isBordered
                as="button"
                className="transition-transform"
                color="secondary"
                name="Jason Hughes"
                size="sm"
                //TODO User Image
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
              />
            </DropdownTrigger>
            
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem key="profile" className="h-14 gap-2">
                <p className="font-semibold">Signed in as</p>
                <p className="font-semibold">zoey@example.com</p>
              </DropdownItem>
              <DropdownItem key="settings"><NavLink to='/Profile' className='block'>Profile</NavLink></DropdownItem>
              <DropdownItem key="logout" color="danger" onClick={()=>{
                localStorage.removeItem("LoginUserToken");
                SetLoginToken(null);
                navigate('/login');
              }}>
                Log Out
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        }
      </NavbarContent>

            
      <NavbarMenu>
        {menuItems.map((item, index) => item.ForLoginUsers == !!loginToken? (
          <NavbarMenuItem key={`${item.Name}-${index}`}>
            <NavLink
              className={`w-full block ${item.path == itemPath? 'text-blue-500': ''}`}
              to={item.path}
              size="lg"
            >
              {item.Name}
            </NavLink>
          </NavbarMenuItem>
        )
        :
        null
        )}
      </NavbarMenu>
    </Navbar>
  );
}
