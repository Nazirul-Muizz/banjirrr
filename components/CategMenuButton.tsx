"use client";

import React, { useState, useEffect} from 'react';
import { CiBowlNoodles } from "react-icons/ci";
import { LuSoup, LuCoffee } from "react-icons/lu";
import { GiSteak } from "react-icons/gi";
import { RiDrinks2Line } from "react-icons/ri";
import { icons } from 'lucide-react';
import { TbSoupFilled } from "react-icons/tb";

// must receive currentTab state from MenuButton
interface CategoryMenuButtonProps {
    currentTab: 'Food' | 'Drinks',
    className?: string
}

export default function CategoryMenuButton({currentTab, className}: CategoryMenuButtonProps) {
    const [currentCategory, setCurrentCategory] = useState('')

    const textStyle = "text-xs sm:text-sm align-middle text-gray-500"

    const iconStyle = "fill-black w-[2em] h-[2em] align-middle justify-self-center"

    return (
        <>
            {currentTab === 'Food' ? (
                <div className='grid grid-rows-[0.25rf_0.25rf_0.25_rf_0.25rf] gap-9'>
                    <button className={className}>
                        <CiBowlNoodles className="fill-gray-800 w-[2em] h-[2em] align-middle justify-self-center transition-all duration-100 active: "/>
                        <h2 className={ textStyle }>Mee Bandung</h2>
                    </button>
                    <button className={className}>
                        <TbSoupFilled className={iconStyle}/>
                        <h2 className={ textStyle }>Aneka Sup</h2>
                    </button>
                    <button className={className}>
                        <h2 className={ textStyle }>Bakso</h2>
                    </button>
                    <button className={className}>
                        <GiSteak className={iconStyle}/>
                        <h2 className={ textStyle }>Western</h2>
                    </button>
                </div>
            ) : (
                <div className='grid grid-rows-[0.5rf_0.5rf] gap-20'>
                    <button className={className}>
                        <LuCoffee className={iconStyle}/>
                        <h2 className={ textStyle }>Minuman Panas</h2>
                    </button>
                    <button className={className}>
                        <RiDrinks2Line className={iconStyle}/>
                        <h2 className={ textStyle }>Minuman Sejuk</h2>
                    </button>
                </div>
            )}
        </>
    )
}