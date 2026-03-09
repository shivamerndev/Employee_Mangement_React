import { createContext, useEffect, useState } from 'react'
import { getkaroitems } from '../utils/LocalStorage'

export const userContext = createContext()

const AuthContext = ({ children }) => {

  const [allUsers, setAllUsers] = useState(null)

  useEffect(() => {
    const { employees, admin, loggedInUser } = getkaroitems()
    setAllUsers({ employees, admin, loggedInUser })
  }, [])

  return (
    <div>
      <userContext.Provider value={allUsers}>
        {children}
      </userContext.Provider>
    </div>
  )
}

export default AuthContext
