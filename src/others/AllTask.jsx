import React from 'react'

const AllTask = ({ data }) => {
  return (
    <div className='w-10/12 h-full flex flex-col py-6 overflow-hidden'>

      {/* Header */}
      <div className='flex items-center gap-3 mb-5'>
        <h1 className='text-slate-800 text-2xl font-bold tracking-tight'>Employee Tasks</h1>
        <span className='text-xs font-semibold bg-violet-100 text-violet-600 px-2.5 py-0.5 rounded-full border border-violet-200'>
          {data ? data.length : 0} employees
        </span>
      </div>

      {/* Table Card */}
      <div className='bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden flex flex-col'>

        {/* Column Headers */}
        <div className='grid grid-cols-5 bg-gradient-to-r from-gray-50 to-slate-50 border-b-2 border-gray-100 px-6 py-3'>
          <span className='text-[11px] font-extrabold text-gray-400 uppercase tracking-widest'>Employee</span>
          <span className='text-[11px] font-extrabold text-blue-500 uppercase tracking-widest text-center'>New</span>
          <span className='text-[11px] font-extrabold text-amber-500 uppercase tracking-widest text-center'>Active</span>
          <span className='text-[11px] font-extrabold text-emerald-600 uppercase tracking-widest text-center'>Done</span>
          <span className='text-[11px] font-extrabold text-red-500 uppercase tracking-widest text-center'>Failed</span>
        </div>

        {/* Rows */}
        <div className='overflow-y-auto'>
          {data && data.map((e, i) => (
            <div
              key={i}
              className={`grid grid-cols-5 px-6 py-3 items-center border-b border-gray-100 last:border-none group transition-all duration-150 hover:bg-violet-50 cursor-default ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}`}
            >
              {/* Name + Avatar */}
              <div className='flex items-center gap-2.5'>
                <div className='w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-400 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm shadow-violet-200'>
                  {e.email[0].toUpperCase()}
                </div>
                <span className='text-slate-700 text-sm font-semibold capitalize truncate group-hover:text-violet-700 transition-colors duration-150'>
                  {e.email.split('@')[0]}
                </span>
              </div>

              {/* New Tasks */}
              <div className='flex justify-center'>
                <span className='min-w-[30px] text-center text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100'>
                  {e.taskCount.newtask}
                </span>
              </div>

              {/* Active */}
              <div className='flex justify-center'>
                <span className='min-w-[30px] text-center text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-100'>
                  {e.taskCount.active}
                </span>
              </div>

              {/* Completed */}
              <div className='flex justify-center'>
                <span className='min-w-[30px] text-center text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100'>
                  {e.taskCount.completed}
                </span>
              </div>

              {/* Failed */}
              <div className='flex justify-center'>
                <span className='min-w-[30px] text-center text-xs font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-500 border border-red-100'>
                  {e.taskCount.failed}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllTask
