import React, { useState } from "react"
import { getMyDetails, login } from "../services/auth"
import { useAuth } from "../context/authContext"
import { useNavigate } from "react-router-dom"
// import axios from "axios"

function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  
  const handleLogin = async (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault() // ignore page refresh
    try {
      const data: any = await login(username, password)

      if (data?.data?.accessToken) {
        await localStorage.setItem("accessToken", data.data.accessToken)
        // sessionStorage.setItem()
        // coockies
        // index DB
        const resData = await getMyDetails()
        setUser(resData.data)
        navigate("/home")

        // navigate to home
      } else {
      }
    } catch (err) {
      console.error(err)
    }
    // try {
    //   // url, body, headers
    //   const response = await axios.post(
    //     "http://localhost:5000/api/v1/auth/login",
    //     {
    //       email: username,
    //       password //   password: password
    //     },
    //     {
    //       headers: {
    //         "Content-Type": "application/json"
    //       }
    //     }
    //   )
    //   // .then
    //   console.log(response)
    //   console.log(response.data) // response body data
    //   console.log(response.status) // response status code
    // } catch (err) {
    //   console.error(err)
    // }
  }

  return (
    <div>
      <input
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login
