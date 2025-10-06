"use client"
import { Box, Button, Grid, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";


const Homepage=()=>{
     const router=useRouter()
        const handleClick=(path:string)=>{
            router.push(path)
        }
    
    return(<>
    <Grid sx={{height:"100vh"}}>
         <Box sx={{ marginLeft: "300px",marginBottom:"10px",height:"150px",width:"700px"}}>
            <Image src="/attires.jpg"
            alt="logo"
            width={800}
            height={500}
            style={{  borderRadius: "12px" ,marginLeft:"100px"}}/>
        </Box>
        <hr></hr>

        <Box sx={{width:"1000px",marginLeft:"200px",marginTop:"10px"}}>
        <Typography variant="h4" sx={{fontFamily:"sans-serif",fontWeight:"bold",marginLeft:"300px",marginTop:"10px"}}>
            Welcome to Attires<br></br></Typography>
            <Typography variant="h5" sx={{fontFamily:"serif"}}>
             where simplicity meets style. We believe fashion should be effortless, timeless, and made for everyday life.<br></br> 
             Our collections are designed with clean lines, premium fabrics, and a <br></br>
             modern touch — so you can look and feel your best, always.
        </Typography>
        </Box>
        <Box sx={{height:"280px"}}>
            <Image
            src="/intro.JPG"
            alt="intro"
            width={800}
            height={100}
            style={{  borderRadius: "12px" ,marginLeft:"300px"}}/>
             </Box>
             <Box>
            <Typography variant="h5" sx={{fontFamily:"serif",marginLeft:"200px",width:"1500px"}}>
                Attires represents a journey towards timeless fashion and modern elegance.Each piece reflects a balance<br></br> 
                of sophistication and comfort, allowing you to embrace simplicity while standing out. <br></br>
                
            </Typography>
       
        <Button variant="contained" sx={{marginLeft:"1200px"}}  onClick={() => handleClick("/collection")}>next</Button>
        </Box>
       
    </Grid>
    
    
    
    
    </>);
};
export default Homepage;
