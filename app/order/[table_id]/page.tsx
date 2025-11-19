import { supabase } from "@/lib/supabase-client";
import MenuList from "@/components/MenuList";
import MenuButton from "@/components/GeneralButton";
import CategoryMenuButton from "@/components/CategMenuButton";
import { GlassWater, UtensilsCrossed } from 'lucide-react';
import CheckoutFooter from "@/components/CheckoutFooter";

export default function OrderPage() {
    const tableId = 1;

    return (
        <div className="grid grid-cols-[1fr_5fr] grid-rows-[1fr_10fr] h-screen bg-white overflow-hidden">
            <aside className="bg-amber-50 p-4 flex flex-col text-center h-screen row-span-2">
                <div className="basis-1/5 translate-y-1/12 text-black">
                    <h1 className="text-xl justify-self-center-safe align-middle" ><b>Menu</b></h1>
                    
                </div>
                <CategoryMenuButton currentTab="Food"/>
            </aside>
            <div className="bg-amber-50 grid grid-cols-[0.3fr_0.6fr] sm:grid-cols-[0.5fr_0.5fr] gap-5 border-4 w-full col-start-2 row-start-1 p-2">
                <div className=" text-gray-800 align-middle justify-self-center">
                    <MenuButton title="Makanan" className=" bg-amber-100 border-2 border-gray-600 p-3 rounded-2xl shadow-lg transition-all duration-100 active:scale-95 active:ring flex flex-row" >
                        <UtensilsCrossed className="align-middle justify-self-center"/>
                    </ MenuButton>
                </div>
                <div className="text-gray-800 align-middle col-span-1">
                    <MenuButton title="Minuman" className="bg-amber-100 border-2 border-gray-600 p-3 rounded-2xl shadow-lg transition-all duration-100 active:scale-95 active:ring flex flex-row"> 
                        <GlassWater className="align-middle justify-self-center"/>
                    </ MenuButton>
                </div>
            </div>
            <div className="col-start-2 row-start-2 border-4 border-t-0 h-full overflow-y-auto">
                <MenuList />
                <CheckoutFooter />
            </div>
        </div>
    )
}