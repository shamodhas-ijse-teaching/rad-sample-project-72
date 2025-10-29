import React from "react"
import { useAuth } from "../context/authContext"

export default function Home() {
  const { user } = useAuth()
  console.log(user)
  return (
    <div>
      <h1>{user?.email}</h1>
    </div>
  )
}
