"use client"
import React, { useEffect, useState } from 'react'
import { Button } from '/components/ui/button'
import { Input } from '/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogClose,
  DialogTitle,
  DialogTrigger,
} from "../../../../../components/ui/dialog"
import EmojiPicker from 'emoji-picker-react'
import db from '../../../../../utils/dbConfig'
import { Budgets } from '../../../../../utils/schema.jsx'
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'
import { PenBox } from 'lucide-react'
import { eq } from 'drizzle-orm'


function EditBudget({budgetInfo, refreshData}) {
    const [emojiIcon, setEmojiIcon] = useState();
    const [openEmojiPicker, setOpenEmojiPicker] = useState(false);
    const [name, setName] = useState();
    const [amount, setAmount] = useState();
    const { user } = useUser();

    useEffect(()=>{
        if(budgetInfo){
            setEmojiIcon(budgetInfo?.icon);
            setName(budgetInfo?.name);
            setAmount(budgetInfo?.amount);
        }
        
    },[budgetInfo])

    const onUpdateBudget=async()=>{
        const result = await db.update(Budgets).set({
            name: name,
            amount: amount,
            icon:emojiIcon,
        }).where(eq(Budgets.id, budgetInfo.id))
        .returning()

        if(result){
            refreshData();
            toast('Budget updated!')
        }
    }

    return (
        <div>

            <Dialog>
                <DialogTrigger asChild>
                    <Button className='flex gap-2 items-center'><PenBox />Edit</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Update Budget</DialogTitle>
                        <DialogDescription>
                            <div className='flex flex-col'>
                                <div className='mt-5 grid grid-cols-2 gap-5 items-center'>
                                    <div>
                                        <div className='mt-2'>
                                            <h2 className='text-black font-medium my-1'>Budget Name</h2>
                                            <Input placeholder="Eg. Market, Grocerry"
                                                defaultValue={budgetInfo?.name}
                                                onChange={(e) => setName(e.target.value)}
                                            />
                                        </div>
                                        <div className='mt-2'>
                                            <h2 className='text-black font-medium my-1'>Budget Amount</h2>
                                            <Input
                                                type="number"
                                                placeholder="Eg. 1000$"
                                                defaultValue={budgetInfo?.amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                            />
                                        </div>

                                    </div>
                                    <div className='w-full h-full'>
                                        <Button variant='outline' className='text-8xl w-full h-full'
                                            onClick={() => setOpenEmojiPicker(!openEmojiPicker)}>{emojiIcon}</Button>
                                        <div className='absolute z-20'>
                                            <EmojiPicker open={openEmojiPicker}
                                                onEmojiClick={(e) => {
                                                    setEmojiIcon(e.emoji)
                                                    setOpenEmojiPicker(false)
                                                }} />
                                        </div>
                                    </div>
                                </div>
                                <div className='w-full'>

                                </div>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="sm:justify-start">
                        <DialogClose asChild>
                            <Button disabled={!(name && amount)} className='mt-5 w-full' onClick={() => onUpdateBudget()}>Update Budget</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default EditBudget