import React from 'react'
import NavBar from './components/NavBar'
import Card from './components/Card'
import { useState, useEffect } from 'react'

const App = () => {

  const [show, setShow] = useState(false)
  // const [isLoggedIn, setIsLoggedIn] = useState(true)
  // const [count, setCount] = useState(0)

  // useEffect(() => {
  //   document.title = `Count: ${count}`
  // }, [count])

  // const users = [
  //   { id: 1, name: "Nishad", role: "Developer" },
  //   { id: 2, name: "Ali", role: "Designer" },
  //   { id: 3, name: "Sara", role: "Manager" },
  //   { id: 4, name: "Zain", role: "Tester" },
  //   { id: 5, name: "NishadPaste", role: "Gamer" }
  // ]

  return (

    <div className="p-10 text-white">
      <button
        onClick={() => setShow(!show)}
        className="rounded bg-blue-500 px-4 py-2"
      >
        {show ? "Hide" : "Show"} details
      </button>

      {show && <p className="mt-4 caret-amber-300">Yeh hidden text hai!</p>}
    </div>

    // <div>
    //   {isLoggedIn ? <h1>Welcome back!</h1> : <h1>Please login</h1>}
    // </div>

    // <>
    //   <NavBar />
    //   <div className="flex gap-4 bg-gray-900 p-10">
    //     <Card name="Nishad" role="Developer" />
    //     <Card name="Ali" role="Designer" />
    //     <Card name="Sara" role="Manager" />
    //   </div>
    // </>


    // <div className="flex h-screen flex-col items-center justify-center gap-4 bg-gray-900 text-white">
    //   <h1 className="text-5xl font-bold">{count}</h1>

    //   <div className="flex gap-3">
    //     <button
    //       onClick={() => setCount(count + 1)}
    //       className="rounded bg-blue-500 px-4 py-2"
    //     >
    //       Increase
    //     </button>

    //     <button
    //       onClick={() => setCount(count - 1)}
    //       className="rounded bg-red-500 px-4 py-2"
    //     >
    //       Decrease
    //     </button>

    //     <button
    //       onClick={() => setCount(0)}
    //       className="rounded bg-gray-600 px-4 py-2"
    //     >
    //       Reset
    //     </button>
    //   </div>
    // </div>

    // <div className="flex gap-4 bg-gray-900 p-10">
    //   {users.map((user) => (
    //     <Card key={user.id} name={user.name} role={user.role} />
    //   ))}
    // </div>

    // <div className="flex h-screen flex-col items-center justify-center gap-4 bg-gray-900 text-white">
    //   <h1 className="text-5xl font-bold">{count}</h1>
    //   <button
    //     onClick={() => setCount(count + 1)}
    //     className="rounded bg-blue-500 px-4 py-2"
    //   >
    //     Increase
    //   </button>
    // </div>

    // <div className="grid gap-4 bg-gray-900 p-10 text-white">
    //   {users.map((user) => (
    //     <div key={user.id} className="rounded bg-gray-800 p-4">
    //       <h2 className="font-bold">{user.name}</h2>
    //       <p className="text-gray-400">{user.email}</p>
    //       <h1 className='font-semibold text-green-400'>{user.phone}</h1>
    //       <h1 className='font-semibold text-red-400'>{user.company.name}</h1>
    //     </div>
    //   ))}
    // </div>

    // <div className="grid gap-4 bg-gray-900 p-10 text-white">
    //   {users.map((user) => (
    //     <div key={user.id} className="rounded bg-gray-800 p-4">
    //       <h2 className="font-bold">{user.name}</h2>
    //       <p className="text-gray-400">{user.email}</p>
    //     </div>
    //   ))}
    // </div>
  )
}

export default App
