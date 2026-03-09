import React from 'react'

const TaskListNumbers = ({bg,num,h1}) => {
  return (
    <div
      style={{ backgroundImage: bg }}
      className="relative w-1/4 rounded-2xl p-5 flex flex-col justify-between overflow-hidden
                 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300
                 border border-white/10 min-h-32"
    >
      {/* Glass shine */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent pointer-events-none rounded-2xl" />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/30 rounded-t-2xl" />

      {/* Big number */}
      <h1 className="text-6xl font-extrabold text-white drop-shadow-md tracking-tight leading-none">
        {num}
      </h1>

      {/* Label */}
      <p className="text-white/80 text-base font-semibold uppercase tracking-widest mt-3">
        {h1}
      </p>
    </div>
  )
}

export default TaskListNumbers;
