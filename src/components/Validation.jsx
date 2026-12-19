import { z } from "zod"

const contactSchema =z.object({

 name:z.string().trim().min(1,"name is Required").min(3,"Minimum 3 characters"),
 email:z.string().trim().min(1,"email is required").email("Invalid email"),
 
  
})

export default contactSchema;