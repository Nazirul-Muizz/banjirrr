"use client";

import { IoIosAdd } from "react-icons/io";
import { FaMinus } from "react-icons/fa6";

export default function MenuList() {
    return (
        <div>
            <div className="flex flex-row">
                <div className="justify-self-start mt-3 ml-2 border-2 w-full mr-2 p-2 rounded-xl flex-7">
                    <h3 className='text-black'>Mee Bandung Biasa</h3>
                    <p className='text-xs text-black justify-self-start mt-2'>Mee, kuah, sayur dan telur</p>
                </div>
                <div className="border-2 rounded-2xl gap-0 mt-3 flex-1 flex flex-col justify-around">
                    <IoIosAdd className="fill-black w-[1em] h-[1em] items-center justify-center flex-1"/>
                    <h3 className="text-xs text-black ml-2">0</h3>
                    <FaMinus className="fill-black w-[1em] h-[1em] ml-2"/>
                </div>
            </div>
            {/*remove outer div after this layout is completed*/}
        </div>
    )
}