import { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/dashboard/EmployeeDashboard";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import { userContext } from "./context/AuthContext";
import { setAllData } from "./utils/LocalStorage"

const App = () => {

  const All = useContext(userContext);
  const [user, setUser] = useState(null);
  const [loggedInUser, setLoggedInUser] = useState(null)


  const HandleLogin = (email, password) => {

    const EmployeesAuth = All.employees && All?.employees.find((e) => e.email === email);

    const AdminAuth = All.admin && All?.admin.find((e) => e.email === email);

    if (EmployeesAuth && EmployeesAuth?.email === email && EmployeesAuth?.password === password) {
      console.log("you are a employee");
      setUser("employees");
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employees', data: EmployeesAuth }))
      // setLoggedInUser(EmployeesAuth)
    } else if (AdminAuth && AdminAuth?.email == email && AdminAuth?.password === Number(password)) {
      console.log("you are an admin");
      setUser("admin");
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', data: AdminAuth }))
    } else {
      alert("invalid credentials");
    }
  };

  useEffect(() => {
    let lsd = localStorage.getItem("admin")
    if (!lsd) {
      console.log("set All Data.")
      setAllData()
    }
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))
    if (loggedInUser) {
      setUser(loggedInUser.role)
      setLoggedInUser(loggedInUser.data)
    }
  }, [All])

  return (
    <div className=" font-semibold h-screen w-full text-white text-2xl">
      {!user ? <Login HandleLogin={HandleLogin} login={setUser} /> : null}
      {user && (user == "employees" ? <EmployeeDashboard data={loggedInUser} logout={setUser} /> : <AdminDashboard logout={setUser} users={All?.employees} data={loggedInUser} />)}
    </div>
  );
};

export default App;
