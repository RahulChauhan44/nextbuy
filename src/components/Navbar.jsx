import {Link} from "react-router-dom"
import ThemeToggle from "./ThemeToggle"

import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'


export default function Navbar() {
  return (
    <Disclosure as="nav" className="relative bg-gray-800">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center text-white">
              <Link to="/"> Next<b className="text-amber-200">BUY</b> </Link>
            </div>
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                  <Link to="/" className="text-white"> Home </Link>
                  <Link to="/about" className="text-white"> About </Link>
              </div>
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            <ThemeToggle/>
            <Link to="/cart" className="text-white mx-2">Cart</Link>
          </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">
          <Link to="/" className="text-white"> Home </Link>
          <br />
          <Link to="/about" className="text-white"> About </Link>
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}


// const Navbar=()=>{
//     return (
//         <nav>
//             <Link to="/">Home</Link>
//             <Link to="/cart">Cart</Link>
//             <Link to="/about">About</Link>
//             <span><ThemeToggle/></span>
//         </nav>
//     )
// }

// export default Navbar