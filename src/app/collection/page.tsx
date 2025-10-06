"use client"
import { Box, Button } from '@mui/material';
import Image from "next/image";
import { useRouter } from 'next/navigation';

const Collection = () => {
  
  const router=useRouter()
          const handleClick=(path:string)=>{
              router.push(path)
          }
  return (
    <div>
      <Box sx={{marginTop:"30px",marginLeft:"400px"}}>
      <Image src="/boxfit.jpg"
                    alt="BOX FIT"
                    width={400}
                    height={400}
                    style={{  borderRadius: "12px" ,marginLeft:"100px"}}/>
                    </Box>
      <Box sx={{display:"flex",marginLeft:"650px",marginTop:"10px"}}>
       
        <Button onClick={()=>handleClick("/boxfit")}>view</Button>
      
      </Box>


      <Box sx={{marginTop:"30px",marginLeft:"400px"}}>
      <Image src="/dropshoulder.jpg"
                    alt="dropshoulder"
                    width={400}
                    height={400}
                    style={{  borderRadius: "12px" ,marginLeft:"100px"}}/>
                    </Box>
      <Box sx={{display:"flex",marginLeft:"650px",marginTop:"10px"}}>
       
        <Button onClick={()=>handleClick("/drop")}>view</Button>
      
      </Box>



      <Box sx={{marginTop:"30px",marginLeft:"400px"}}>
      <Image src="/oversized.jpg"
                    alt="oversized"
                    width={400}
                    height={400}
                    style={{  borderRadius: "12px" ,marginLeft:"100px"}}/>
                    </Box>
                    <Box sx={{display:"flex",marginLeft:"650px",marginTop:"10px"}}>
                    <Button onClick={()=>handleClick("/oversized")}>view</Button>
                    </Box>
      


        
      
    </div>
  );
}

export default Collection;
