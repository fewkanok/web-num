import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiBars3BottomRight } from 'react-icons/hi2';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [showLabel, setShowLabel] = useState({
    work1: false,
    work2: false,
    work3: false,
  });

  const hdlToggle = () => {
    setIsOpen(!isOpen);
  };

  const toggleLabel = (key) => {
    setShowLabel((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <header className=' text-black'>
      <nav className='flex justify-between items-center p-4 h-16'>
        <a href="#" className='text-2xl'>Numerical</a>
        <div className={`absolute right-0 top-16 text-black
            flex flex-col items-end p-4 
            lg:static lg:items-center lg:bg-transparent lg:p-9
            ${isOpen ? 'top-14' : 'top-full hidden lg:block'}`}
          >
          <ul className='flex flex-col items-center gap-8 lg:flex-row'>
            
            <li onClick={() => toggleLabel('work1')} className='relative flex flex-col'
              >
              <div className={`flex items-center gap-1 cursor-pointer duration-140 text-2xl
              ${ showLabel.work1 ?'text-green-700 scale-110 -translate-y-1 underline'
                    : 'hover:text-green-700 hover:scale-110 hover:-translate-y-1 hover:underline'
                }`}
                >
                Root of Equation
              </div>

              <ul className={`lg:absolute top-full left-1/2 lg:-translate-x-1/2 mt-2
                flex flex-col items-center gap-2 text-black
                ${showLabel.work1 ? 'block': 'hidden'}
                `}>
                <Link to='/bisection' className="hover:text-green-400">
                  Bisection
                </Link>
                  <Link to='/falseposition' className="hover:text-green-400">
                  FalsePosition(test)
                </Link>
              </ul>

            </li>

            <li onClick={() => toggleLabel('work2')} className='relative flex flex-col'>

              <div className={`flex items-center gap-1 cursor-pointer duration-140 text-2xl
              ${ showLabel.work2 ?'text-green-700 scale-110 -translate-y-1 underline'
                    : 'hover:text-green-700 hover:scale-110 hover:-translate-y-1 hover:underline'
                }`}
                >
                Linear
              </div>

              <ul className={`lg:absolute top-full left-1/2 lg:-translate-x-1/2 mt-2
                flex flex-col items-center gap-2 text-black
                ${showLabel.work2 ? 'block': 'hidden'}
                `}>
                <Link to='/bisection' className="hover:text-green-400">
                  (test)
                </Link>
                  <Link to='/bisection' className="hover:text-green-400">
                  (test)
                </Link>
              </ul>
            </li>

          </ul>
        </div>
        <div className='lg:hidden'>
          <HiBars3BottomRight onClick={hdlToggle}/>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
