"use client"
import { UserButton, useUser } from '@clerk/nextjs'
import React, { useEffect, useState } from 'react'
import CardInfo from './_components/CardsInfo'
import { eq,  getTableColumns, sql, desc } from 'drizzle-orm'
import { Budgets, Expenses } from '../../../utils/schema'
import db  from '../../../utils/dbConfig'
import BarChartDashboard from './_components/BarChartDashboard'
import BudgetItem from './budgets/_components/BudgetItem'
import ExpenseListTable from './Expenses/_components/ExpenseListTable'
function Dashboard() {
  const {user} = useUser();
  const [budgetList, setBudgetList] = useState([]);
  const[expensesList, setExpensesList] = useState([]);
  useEffect(()=>{
    user&&getBudgetList();
  },[user])

  const getAllExpenses = async() => {
    const result = await db.select({
      id: Expenses.id,
      name: Expenses.name,
      amount: Expenses.amount,
      createdAt: Expenses.createdAt
    }).from(Budgets)
    .rightJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
    .where(eq(Budgets.createdBy, user?.primaryEmailAddress?.emailAddress))
    .orderBy(desc(Expenses.id));
    setExpensesList(result);
    console.log(result);
  }

  const getBudgetList=async()=>{
    const result = await db.select({
      ...getTableColumns(Budgets),
      totalSpend: sql `sum(${Expenses.amount})`.mapWith(Number),
      totalItem: sql `count(${Expenses.id})`.mapWith(Number)
    }).from(Budgets)
    .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
    .where(eq(Budgets.createdBy, user?.primaryEmailAddress?.emailAddress))
    .groupBy(Budgets.id)
    .orderBy(desc(Budgets.id))
    ;

    setBudgetList(result);
    getAllExpenses();
  }
  return (
    <div className='p-5'>
      <h2 className='font-bold text-3xl'>Hi, {user?.fullName} ✌️</h2>
      <p>Here's, Whats happeneing happening with your money, Lets mange your expenses</p>

      <CardInfo budgetList={budgetList} />
      <div className='grid grid-cols-1 lg:grid-cols-3 mt-6 gap-5'>
        <div className='lg:col-span-2'>
          <BarChartDashboard budgetList={budgetList} />
          <ExpenseListTable expenseList={expensesList}
          refreshData={()=>getBudgetList()} />
        </div>
        <div className='grid gap-5'>
          <h2 className='font-bold text-lg'>Latest Budgets</h2>
          {budgetList.map((budget, index)=>(
            <BudgetItem budget={budget} key={index} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Dashboard