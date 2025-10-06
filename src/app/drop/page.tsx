"use client"
import { Box, Button, Typography } from '@mui/material';
import  { useState } from 'react';
import Image from "next/image";



const Boxfit = () => {
    const[count,setCount]=useState(0);
    const[ccount,setCcount]=useState(0);
    const[cccount,setCccount]=useState(0);
    
  return (
    <div>
      
     
        <Box sx={{marginTop:"30px",marginLeft:"300px"}}>
          <Typography variant="h4" sx={{marginLeft:"200px"}}>DROPSHOULDER(Chocolate)</Typography>
      <Image src="/dropchocolate.jpg"
                    alt="whitebox"
                    width={400}
                    height={400}
                    style={{  borderRadius: "12px" ,marginLeft:"200px"}}/>
                    </Box>
                    
      <Box sx={{marginLeft:"300px",marginTop:"10px"}}>
        <Typography variant='h5'>The White DROPSHOULDER Fit T-Shirt is a timeless wardrobe essential.<br></br> 
      With its relaxed, boxy shape and crisp white color, it offers comfort and style in one.<br></br>
       Perfect for layering or wearing on its own, this tee makes everyday dressing effortless<br></br>
        and effortlessly cool.</Typography>
       
       <Box sx={{display:"flex",marginLeft:"300px",marginBottom:"40px"}}>
        <Button onClick={() => setCount(count - 1)}>-</Button>
         <Typography variant="h4">{count}</Typography>
      <Button onClick={() => setCount(count + 1)} sx={{fontWeight:"bold"}} >+</Button>
      <Button  sx={{backgroundColor:"black",color:"white"}}>buynow</Button>
      </Box>
      </Box>
      <hr></hr>



       <Box sx={{marginLeft:"300px",marginTop:"20px"}}>
          <Typography variant="h4" sx={{marginLeft:"200px",marginTop:"1px"}}>DROPSHOULDER(Snowhite)</Typography>
      <Image  src="/dropwhite.jpg"
                    alt="dropwhite"
                    width={400}
                    height={400}
                    style={{  borderRadius: "12px" ,marginLeft:"200px"}}/>
                    </Box>
                    
      <Box sx={{marginLeft:"300px",marginTop:"10px",marginBottom:"10px"}}>
        <Typography variant='h5'>The DROPSHOULDER(Snowhite) T-Shirt is a versatile essential for any wardrobe. <br></br>
        Its relaxed, boxy silhouette and deep black hue offer both comfort and effortless style. <br></br>
        Perfect for layering or wearing solo, this tee adds a sleek, modern touch to your everyday look.</Typography>
        </Box>
       
       <Box sx={{display:"flex",marginLeft:"600px",marginBottom:"30px"}}>
        <Button onClick={() => setCcount(ccount - 1)}>-</Button>
         <Typography variant="h4">{ccount}</Typography>
      <Button onClick={() => setCcount(ccount + 1)} sx={{fontWeight:"bold"}} >+</Button>
      <Button  sx={{backgroundColor:"black",color:"white"}}>buynow</Button>
     
      </Box>
      <hr></hr>


      <Box sx={{marginLeft:"300px",marginTop:"20px"}}>
          <Typography variant="h4" sx={{marginLeft:"150px",marginTop:"1px"}}>DROPSHOULDER(ShowChoColate)</Typography>
      <Image  src="/green.jpg"
                    alt="green"
                    width={400}
                    height={400}
                    style={{  borderRadius: "12px" ,marginLeft:"200px"}}/>
                    </Box>
                    
      <Box sx={{marginLeft:"300px",marginTop:"10px",marginBottom:"10px"}}>
        <Typography variant='h5'>The dropchocolate(DROPSHOULDER) T-Shirt is a versatile essential for any wardrobe. <br></br>
        Perfect for layering or wearing on its own, this tee makes everyday dressing effortless<br></br>
       

        Its relaxed, boxy silhouette and deep black hue offer both comfort and effortless style. <br></br>
        Perfect for layering or wearing solo, this tee adds a sleek, modern touch to your everyday look.</Typography>
        </Box>
       
       <Box sx={{display:"flex",marginLeft:"600px",marginBottom:"30px"}}>
        <Button onClick={() => setCccount(cccount - 1)}>-</Button>
         <Typography variant="h4">{cccount}</Typography>
      <Button onClick={() => setCccount(cccount + 1)} sx={{fontWeight:"bold"}} >+</Button>
      <Button  sx={{backgroundColor:"black",color:"white"}}>buynow</Button>
     
      </Box>
      <hr></hr>
     
     



       

      
      
    </div>
  );
}

export default Boxfit;
