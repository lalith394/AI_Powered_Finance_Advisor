"use client"
import Image from 'next/image'
import { LayoutGrid, LogOut, PiggyBank, ReceiptText, ShieldCheck } from 'lucide-react'
import { SignOutButton, UserButton } from '@clerk/nextjs'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { Button } from '../../../../components/ui/button'
import Link from 'next/link'
function SideNav() {
    const itemList = [
        {
            id:1,
            name: "Dashboard",
            icon: LayoutGrid,
            path: '/Dashboard'
        },
        {
            id:2,
            name: "Budgets",
            icon: PiggyBank,
            path: '/Dashboard/budgets'
        },
        {
            id:3,
            name: "Expenses",
            icon: ReceiptText,
            path: '/Dashboard/Expenses'
        },
        
        {
            id:4,
            name:"Ai ChatBot",
            icon: ShieldCheck,
            path:'/Dashboard/AiBot'
        }
    ]
    const path = usePathname();
    useEffect(()=>{
        console.log(path)
    },[path])
  return (
    <div className='h-screen p-5 border shadow-sm flex flex-col justify-between'>
        <div>
        <Image src={'/logo.svg'}
        alt='logo'
        width={160}
        height={100}
        />
        <div className='mt-5'>
            {itemList.map((items, index)=>(
                <Link href={items.path}>
                <h2 className={`flex gap-2 items-center text-gray-500 font-medium p-5 cursor-pointer rounded-md 
                hover:text-primary hover:bg-blue-100 mb-2
                ${path==items.path&&'text-primary bg-blue-100'}
                `}>
                    <items.icon />
                    {items.name}
                </h2>
                </Link>
            ))}
        </div>
        </div>
        <div className='bottom-10 pd-5 flex flex-col gap-2 items-center'>
            <div  className='flex gap-2 items-center'>
            <UserButton />
            <Link href={'/Dashboard/profile'}>
                <h2 className='text-primary hover:underline'>Profile</h2>
            </Link>
            </div>
            <Button variant='destructive' className='w-full'>
                <LogOut />
                <SignOutButton />
            </Button>
        </div>
    </div>
  )
}

export default SideNav