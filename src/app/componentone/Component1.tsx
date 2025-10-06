"use client"
import { Box, Button, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Component1=()=>{
    const router=useRouter()
        const handleClick=(path:string)=>{
            router.push(path)
        }
    const [form,setForm]=useState({
        name:"",
        email:"",
        number:0,
        password:"",
    })
    const handleSubmit = () => {
    
    const Email = "jine@gmail.com";
    const Password = "12345";

    if (!form.email || !form.password) {
      alert("Please fill in both email and password.");
    } else if (form.email === Email && form.password === Password) {
      alert("Login Successful!");
      router.push("/home")
      
    }
    else{
        alert("invalid email or password")
    }
  };
    const handlechange=(event:React.ChangeEvent<HTMLInputElement>)=>{
        const name=event.target.name;
        const value=event.target.value;
        setForm({...form,[name]:value});
    };
   
    
    return(<>
    <Box sx={{marginLeft:"600px",marginTop:"100px"}}>
        <Typography variant="h3"  sx={{marginBottom:"20px",fontFamily:"sans-serif",fontWeight:"bold"}}>ATTIRES</Typography>
        <TextField type="name" placeholder="name" onChange={handlechange} name="name" value={form.name} sx={{marginBottom:"20px"}}></TextField><br></br>
        <TextField type="email" placeholder="email" onChange={handlechange} name="email" value={form.email}  sx={{marginBottom:"20px"}}></TextField><br></br>
         <TextField type="number" placeholder="number" onChange={handlechange} name="number" value={form.number}  sx={{marginBottom:"20px"}}></TextField><br></br>
          <TextField type="password" placeholder="password" onChange={handlechange} name="password" value={form.password}  sx={{marginBottom:"20px"}}></TextField><br></br>
          <Button sx={{backgroundColor:"black",color:"white",width:"200px"}} onClick={handleSubmit}>login</Button><br></br>
          <Button sx={{backgroundColor:"black",color:"white",width:"200px", marginLeft:"650px",marginTop:"100px"}} onClick={()=>handleClick("/about")} >next</Button>
    </Box>
</>)
};
export default Component1;