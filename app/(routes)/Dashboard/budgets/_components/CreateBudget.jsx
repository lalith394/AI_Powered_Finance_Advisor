"use client"
import React, { useState } from 'react'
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

function CreateBudget({ refreshData }) {
  const [emojiIcon, setEmojiIcon] = useState('😁');
  const [openEmojiPicker, setOpenEmojiPicker] = useState(false);
  const [name, setName] = useState();
  const [amount, setAmount] = useState();
  const { user } = useUser();
  const onCreateBudget = async () => {
    const result = await db.insert(Budgets)
      .values({
        name: name,
        amount: amount,
        createdBy: user?.primaryEmailAddress?.emailAddress,
        icon: emojiIcon
      }).returning({ insertedId: Budgets.id })
    if (result) {
      refreshData()
      toast('New Budget added!')
    }
  }
  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <div className='bg-slate-100 p-10 rounded-md items-center flex flex-col border-2 border-dashed
        cursor-pointer hover:shadow-md'>
            <h2 className='text-3xl'>+</h2>
            <h2>Create New Budget</h2>
          </div>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Budget</DialogTitle>
            <DialogDescription>
              <div className='flex flex-col'>
                <div className='mt-5 grid grid-cols-2 gap-5 items-center'>
                  <div>
                    <div className='mt-2'>
                      <h2 className='text-black font-medium my-1'>Budget Name</h2>
                      <Input placeholder="Eg. Market, Grocerry"
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className='mt-2'>
                      <h2 className='text-black font-medium my-1'>Budget Amount</h2>
                      <Input
                        type="number"
                        placeholder="Eg. 1000$"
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
              <Button disabled={!(name && amount)} className='mt-5 w-full' onClick={() => onCreateBudget()}>Create Budget</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  )
}

export default CreateBudget