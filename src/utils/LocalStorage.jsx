const employees = [
  {
    id: 1,
    email: "emp1@ex.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Prepare Monthly Report",
        taskDescription: "Compile and submit the monthly sales report.",
        taskDate: "2025-04-01",
        category: "Reports",
        active: true,
        newtask: false,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { active: 1, completed: 1, failed: 0, newtask: 1 },
  },
  {
    id: 2,
    email: "emp2@ex.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Team Meeting",
        taskDescription: "Discuss new project roadmap.",
        taskDate: "2025-04-03",
        category: "Meetings",
        active: true,
        newtask: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Fix Server Issues",
        taskDescription: "Resolve downtime problems.",
        taskDate: "2025-04-04",
        category: "IT",
        active: false,
        newtask: false,
        completed: false,
        failed: true,
      },
    ],
    taskCount: { active: 1, completed: 0, failed: 1, newtask: 0 },
  },
  {
    id: 3,
    email: "empl3@ex.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Social Media Strategy",
        taskDescription: "Plan for next month's campaigns.",
        taskDate: "2025-04-06",
        category: "Marketing",
        active: false,
        newtask: true,
        completed: false,
        failed: false,
      }
    ],
    taskCount: { active: 1, completed: 1, failed: 0, newtask: 1 },
  },
  {
    id: 4,
    email: "empl4@ex.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Client Onboarding",
        taskDescription: "Guide new clients through setup.",
        taskDate: "2025-04-10",
        category: "Support",
        active: true,
        newtask: false,
        completed: false,
        failed: false,
      },

    ],
    taskCount: { active: 1, completed: 1, failed: 1, newtask: 0 },
  },
  {
    id: 5,
    email: "emp5@ex.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Security Audit",
        taskDescription: "Check system vulnerabilities.",
        taskDate: "2025-04-15",
        category: "Security",
        active: false,
        newtask: false,
        completed: false,
        failed: true,
      },
    ],
    taskCount: { active: 1, completed: 0, failed: 1, newtask: 0 },
  },
];

const admin = [{
  id: 1,
  email: "admin@ex.com",
  password: 123,
}];

export const setAllData = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getkaroitems = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  return { employees, admin, loggedInUser };;
};

export const taskCountUpdate = () => {
  let lsd = JSON.parse(localStorage.getItem("employees"))
  let newArr = lsd.map(e => {
    e.taskCount.active = e.tasks.filter(t => t.active).length
    e.taskCount.completed = e.tasks.filter(t => t.completed).length
    e.taskCount.failed = e.tasks.filter(t => t.failed).length
    e.taskCount.newtask = e.tasks.filter(t => t.newtask).length
    return e
  })
  localStorage.setItem("employees", JSON.stringify(newArr))
}