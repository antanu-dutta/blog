import React, { useState } from "react";
import { LayoutDashboard, Lock, LockIcon } from "lucide-react";
import { NavLink } from "react-router-dom";
import Container from "./Container";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  // const [user, setUser] = useState(false);
  const { user } = useAuth();
  return (
    <header className="shadow-primary bg-white">
      <Container>
        <div className="flex items-center justify-between">
          <div className="text-3xl tracking-wider uppercase">Blogify</div>
          <div>
            {!user ? (
              <NavLink to={"/login"}>
                <button className="flex items-center justify-center cursor-pointer hover:bg-primary-hover gap-3 text-white p-2 px-5 rounded-lg bg-primary duration-300">
                  Login <LockIcon size={16} />
                </button>
              </NavLink>
            ) : (
              <NavLink to={"/dashboard"}>
                <button className="flex items-center justify-center cursor-pointer hover:bg-primary-hover gap-3 text-white p-2 px-5 rounded-lg bg-primary duration-300">
                  Dashboard <LayoutDashboard size={16} />
                </button>
              </NavLink>
            )}
            <NavLink to={"/login"}></NavLink>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
