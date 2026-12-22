import axios from "axios"

export default axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000"
  
})
console.log("API URL:", import.meta.env.VITE_API_URL)