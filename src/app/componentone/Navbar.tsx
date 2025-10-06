"use client"
import { AppBar, Box, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { useRouter } from "next/navigation"
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";


const Navbar=()=>{
    const router=useRouter()
    const handleClick=(path:string)=>{
        router.push(path)
    }

    return(<>
    <div>
        <AppBar position="static">
            <Toolbar sx={{display:"flex",justifyContent:"space-between",backgroundColor:"black"}}>
                <Box >
                    <Typography variant="h4" sx={{color:"white",fontFamily:"serif",fontWeight:"bold",backgroundColor:"black"}}>attires</Typography>

                </Box>
                 <Box>
                    <Button sx={{color:"white",fontWeight:"bold"}} onClick={() => handleClick("/home")}>home</Button>
                     <Button sx={{color:"white",fontWeight:"bold"}} onClick={()=> handleClick("/collection")}> collection</Button>
                      <Button sx={{color:"white",fontWeight:"bold"}} onClick={()=>handleClick("/about")}>about</Button>
                       <Button sx={{color:"white",fontWeight:"bold"}} onClick={()=>handleClick("/componentone")}>login</Button>
                       <IconButton color="inherit">
          <ShoppingCartIcon />
        </IconButton>
                 </Box>
                

                

            </Toolbar>
        </AppBar>
    </div>


    </>);
}
export default Navbar;