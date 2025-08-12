"use client"
import React from 'react'
import Image from 'next/image'
import { Button } from '/components/ui/button'
import { UserButton, useUser } from '@clerk/nextjs'
import Link from 'next/link'


function Header() {
  const {user, isSignedIn} = useUser();
  return (
    <div className='flex justify-between p-5 shadow-sm'>
        <Image src={'./logo.svg'} alt='Logo' width={150} height={100} />
        {isSignedIn?
      <UserButton /> :  
      <Link href={'/sign-in'}>
      <Button variant='default'>Get Started</Button>
      </Link>
      }
        
    </div>
  )
}

export default Header