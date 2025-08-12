"use client"
import React, { useEffect, useState } from 'react'
import SideNav from './_components/SideNav'
import DashboardHeader from './_components/DashboardHeader'
import  db from '../../../utils/dbConfig.jsx'
import { Budgets, UserInfo } from '../../../utils/schema.jsx'
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation';
import { eq,  getTableColumns, sql, desc, count } from 'drizzle-orm'

function DashboardLayout({ children }) {
  const {user} = useUser();
  const router = useRouter();
  const [userMail, setuserMail] = useState(user?.primaryEmailAddress?.emailAddress);
  useEffect(() => {
      user&&checkUserBudget();
  }, [user])

  const checkUserBudget=async()=>{
      const result=await db.select()
      .from(Budgets)
      .where(eq(Budgets.createdBy, user?.primaryEmailAddress?.emailAddress))
        console.log(result);
        const CheckUser= await db.select({ count: sql`COUNT(*)` }).from(UserInfo).where(eq(UserInfo.createdBy, userMail));
        if(CheckUser[0]?.count < 1){
          router.replace('/Dashboard/createAccount');
        }
        else if(result?.length == 0){
          router.replace('/Dashboard/budgets');
        }
  };



  return (
    <div>
      {checkUserBudget}
      <div className='fixed md:w-64 hidden md:block'>
        <SideNav />
      </div>
      
      <div className='md:ml-64'>
        <DashboardHeader />
        {children}
      </div>
    </div>
  );
}

export default DashboardLayout;
