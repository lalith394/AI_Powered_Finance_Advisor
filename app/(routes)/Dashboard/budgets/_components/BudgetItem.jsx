import React from 'react'
import Link from 'next/link'
function BudgetItem({ budget }) {
    const calculatedProgress = () => {
        const perc = (budget?.totalSpend / budget?.amount) * 100;
        return perc.toFixed(2);
    }
    return (
        <Link href={'/Dashboard/Expenses/' + budget?.id}>
            <div className='p-2 border rounded-lg hover:shadow-md cursor-pointer h-[170px]'>
                <div className='flex gap-2 items-center p-2 justify-between'>
                    <div className='flex gap-2 items-center p-3'>
                        <h2 className='text-2xl p-2 px-4 bg-slate-100 rounded-full'>{budget?.icon}</h2>
                        <div>
                            <h2 className='font-bold'>{budget?.name}</h2>
                            <h2 className='text-sm text-gray-500'>{budget?.totalItem} Item</h2>
                        </div>

                    </div>
                    <h2 className='font-bold text-primary text-lg'>${budget?.amount}</h2>
                </div>
                <div className='mt-2'>
                    <div className='flex justify-between items-cente mb-3'>
                        <h2 className='text-xs text-slate-400'>${budget?.totalSpend ? budget?.totalSpend : 0} Spend</h2>
                        <h2 className='text-xs text-slate-400'>${budget?.amount - budget?.totalSpend} Remaining</h2>
                    </div>
                    <div className='w-full bg-slate-300 h-2 rounded-full'>
                        <div className='bg-primary h-2 rounded-full'
                            style={{ width: `${calculatedProgress()}%` }}
                        >
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default BudgetItem