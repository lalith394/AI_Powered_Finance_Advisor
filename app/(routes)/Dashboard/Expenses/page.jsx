"use client"
import { UserButton, useUser } from '@clerk/nextjs'
import React, { useEffect, useState } from 'react'
import { eq,  getTableColumns, sql, desc } from 'drizzle-orm'
import { Budgets, Expenses } from '../../../../utils/schema'
import db  from '../../../../utils/dbConfig'
import ExpenseListTable from './_components/ExpenseListTable'
function Expenses_page() {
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
    <div className='m-5'>
        <ExpenseListTable expenseList={expensesList}
          refreshData={()=>getBudgetList()} />
    </div>
  )
}

export default Expenses_page