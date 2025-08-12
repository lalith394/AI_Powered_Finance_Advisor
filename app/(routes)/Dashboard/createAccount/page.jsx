"use client"
import React, { useState } from 'react'
import { Input } from '../../../../components/ui/input'
import { useUser } from '@clerk/nextjs'
import { ArrowRight, Edit, Edit2Icon } from 'lucide-react';
import { eq,  getTableColumns, sql, desc, count } from 'drizzle-orm'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Label } from "../../../../components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select"
import Link from 'next/link';
import db from '../../../../utils/dbConfig';
import { UserInfo } from '../../../../utils/schema';
import { toast } from 'sonner';
import { countDistinct } from 'drizzle-orm';
function CreateAccount() {
    const { user } = useUser();
    const [userName, setUserName] = useState(user?.fullName);
    const [userAge, setUserAge] = useState(18);
    const [userGender, setUserGender] = useState("");
    const [userPinfo, setUserPinfo] = useState([]);
    const [userMail, setUserMail] = useState(user?.primaryEmailAddress?.emailAddress);
    
    const handleChange = (value) => {
      setUserGender(value);
    };
    const addUserInfo=async()=>{
        const CheckUser= await db.select({ count: sql`COUNT(*)` }).from(UserInfo).where(eq(UserInfo.createdBy, userMail));
        if(CheckUser[0]?.count < 1){
          const result = await db.insert(UserInfo)
          .values({
              name: userName,
              age: userAge,
              gender: userGender,
              createdBy: user?.primaryEmailAddress?.emailAddress,
          }).returning({insertedId: UserInfo.id});
          if(result){
            toast('Personal Info Added!');
        }
        }else{
          const result = await db.update(UserInfo).set({
            name: userName,
              age: userAge,
              gender: userGender,
              createdBy: user?.primaryEmailAddress?.emailAddress,
          })
          if(result){
            toast("Personal Info Added!");
          }
        }
        

        
    }
    const setPersonalInfo=()=>{
        const result = () => (setUserPinfo({
            userName: userName,
            userAge: userAge,
            userGender : userGender,
        }));
        addUserInfo();
        console.log(userPinfo);
    }
    return (
        <div className='m-5 flex justify-center items-center'>
            <Card className="w-[350px]">
      <CardHeader>
        <CardTitle className='text-primary'>Create Account</CardTitle>
        <CardDescription>Personal Details</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder={user?.fullName} onChange={(e)=>setUserName(e.target.value)} />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Age</Label>
              <Input type= "number" min='1' id="name" placeholder={userAge} 
              onChange={(e)=>setUserAge(e.target.value)}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="gender">Gender</Label>
              <Select onValueChange={handleChange}>
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select"/>
                </SelectTrigger>
                <SelectContent position="popper" placeholder='male'>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="na">Prefer Not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
      <Link href={'/Dashboard/createAccount/FinancialDetails'} className='w-full'>
            <Button className='w-full' onClick={()=>setPersonalInfo()}>
            <div className='flex items-center justify-between gap-2'>   
                    <div>Next</div>
                    <ArrowRight /> 
                </div>
            </Button>
        </Link>
      </CardFooter>
    </Card>

        </div>
        

    )
}

export default CreateAccount