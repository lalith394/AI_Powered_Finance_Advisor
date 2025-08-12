"use client"
import React, { useState } from 'react'
import { Input } from '../../../../../components/ui/input'
import { useUser } from '@clerk/nextjs'
import { ArrowBigLeft, ArrowLeft, ArrowRight, Edit, Edit2Icon } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../../../../../components/ui/card"
import { Button } from "../../../../../components/ui/button"
import { Label } from "../../../../../components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../../components/ui/select"
import Link from 'next/link';
import db from '../../../../../utils/dbConfig';
import { UserInfo } from '../../../../../utils/schema';
import { toast } from 'sonner';
import { eq,  getTableColumns, sql, desc } from 'drizzle-orm'
function FinancialDetails() {
    const { user } = useUser();
    const [incometype, setincomeType] = useState("");
    const [avgincome, setavgincome] = useState();
    const [balance, setBalance] = useState();
    const [userMail, setUserMail] = useState(user?.primaryEmailAddress?.emailAddress);
    const handleChange = (value) => {
      setincomeType(value);
    };
    const setUserInfo=async()=>{
      const result = await db.update(UserInfo)
      .set({
          incomeType: incometype,
          avgIncome: avgincome,
          balance: balance,
      }).where(eq(UserInfo.createdBy, userMail))
      .returning();

      if(result){
        toast('Hurray Account created!');
      }
  }
    return (
        <div className='m-5 flex justify-center items-center'>
            <Card className="w-[350px]">
      <CardHeader>
        <CardTitle className='text-primary'>Create Account</CardTitle>
        <CardDescription>Financial Details</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Income type</Label>
              <Select onValueChange={handleChange}>
                <SelectTrigger id="incometype">
                  <SelectValue placeholder="Select"/>
                </SelectTrigger>
                <SelectContent position="popper" placeholder='Income Type' onChange={(e)=>setincomeType(e.target.value)}>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Anually</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Avg Income</Label>
              <Input type= "number" min='1' placeholder="Eg. $18000" onChange={(e)=>setavgincome(e.target.value)}/>
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="gender">Balance/ Savings</Label>
              <Input type= "number" min='0' id="name" placeholder="Eg. $10000" onChange={(e)=>setBalance(e.target.value) }/>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
      <Link href={'/Dashboard/createAccount'}>
            <Button className='w-full bg-red-400 hover:bg-red-600'>
                <div className='flex items-center justify-between gap-2'>
                    <ArrowLeft /> 
                    <div>Prev</div>
                </div>
            </Button>
        </Link>
        <Link href={'/Dashboard/budgets'}>
            <Button className='w-full' onClick={()=>setUserInfo()}>
            <div className='flex items-center justify-between gap-2'>
                    
                    <div>Submit</div>
                    <ArrowRight /> 
                </div>
            </Button>
        </Link>
      </CardFooter>
    </Card>

        </div>
        

    )
}

export default FinancialDetails