import React from 'react';
import { useState } from 'react';
import Link from './link.jsx'
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';

const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Players",
    path: "/players"
  },
  {
    id: 4,
    name: "Contact",
    path: "/contact"
  }
]

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const links = navLinks.map(route => <li key={route.id}><Link route={route}></Link></li>)

    return (
        <nav className="flex items-center justify-between p-4 bg-gray-800 text-white">

            <div className="flex items-center gap-2" onClick=
            {() => setIsOpen(!isOpen)}>{isOpen ? <X className="md:hidden"></X> : <Menu className="md:hidden"></Menu>}

            <ul className={`md:hidden absolute bg-amber-600 left-10 p-4 duration-500 ${isOpen ? 'top-4' : '-top-40'}`}>
                {links}
            </ul>   

            <span className="ml-4">My NavBar</span>
            </div>
            
            {/* <ul className="flex gap-4">
                {
                    navLinks.map(route => <li key={route.id}>
                        <a href={route.path}>{route.name}</a>
                        </li>)
                }
            </ul>
            */}

            <ul className="flex gap-4 md:hidden">
                {
                    links
                }
            </ul>
        </nav>
    );
};

export default NavBar;