import { UserButton } from '@clerk/nextjs'
import React from 'react'
import SearchBar from './SearchBar'

function DashboardHeader() {
  const itemList = [
  "Dashboard","Budgets","Expenses","Upgrade",
]
  return (
    <div className='p-5 shadow-sm border-b flex justify-between items-center'>
        <div>
            <SearchBar data={itemList}/>
        </div>
        <div>
            <UserButton />
        </div>
    </div>
  )
}

export default DashboardHeader