import React from 'react'
import Header from '../../others/Header'
import TaskListNumbers from '../../others/TaskListNumbers'
import TaskLists from '../../others/TaskLists'
import Cards from './Cards'

const EmployeeDashboard = ({data,logout}) => {
  // console.log(data)
  return ( data ?
    <div className='h-full w-full'>
        <Header logout={logout} data={data}/>
        <TaskLists tasks={data.tasks}/>
        <Cards data = {data} />
    </div> 
    : <h1>data nahi hai bro</h1>
  )
}

export default EmployeeDashboard
