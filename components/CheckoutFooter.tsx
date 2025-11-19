"use client";

import { FaArrowRight } from "react-icons/fa";

export default function CheckoutFooter() {
    return (
        <div className='bg-[#C1E1C1] fixed bottom-0 w-fit mb-3 justify-self-start ml-3 pr-3 flex flex-row border-2 border-black rounded-2xl'>
            <h2 className='justify-start p-5 text-sm text-black'>Checkout Pesanan</h2>
            <FaArrowRight className="w-[2em] h-[1.5em] fill-black border-2 border-white bg-white rounded-full mt-4"/>
        </div>
    )
}