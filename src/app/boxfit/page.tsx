"use client";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";

const Boxfit = () => {
  const [count, setCount] = useState(0);
  const [ccount, setCcount] = useState(0);
  const [cccount, setCccount] = useState(0);
  const [ount,setOunt]=useState(0);

  return (
    <div>
      <Card>
        <Box sx={{ marginTop: "30px", marginLeft: "400px" }}>
          <Typography variant="h4" sx={{ marginLeft: "150px" }}>
            BOXIFIT(SandyWhite)
          </Typography>
          <Image
            src="/whitebox.jpg"
            alt="whitebox"
            width={400}
            height={400}
            style={{ borderRadius: "12px", marginLeft: "100px" }}
          />
        </Box>

        <Box sx={{ marginLeft: "300px", marginTop: "10px" }}>
          <Typography variant="h5">
            The White Box Fit T-Shirt is a timeless wardrobe essential.<br></br>
            With its relaxed, boxy shape and crisp white color, it offers
            comfort and style in one.<br></br>
            Perfect for layering or wearing on its own, this tee makes everyday
            dressing effortless<br></br>
            and effortlessly cool.
          </Typography>

          <Box
            sx={{ display: "flex", marginLeft: "300px", marginBottom: "40px" }}
          >
            <Button
              onClick={() => {
                if (count > 0) {
                  setCount(count - 1);
                }
              }}
            >
              -
            </Button>
            <Typography variant="h4">{count}</Typography>
            <Button
              onClick={() => {
                if (count < 10) {
                  setCount(count + 1);
                }
              }}
              sx={{ fontWeight: "bold" }}
            >
              +
            </Button>
            <Button sx={{ backgroundColor: "black", color: "white" }}>
              buynow
            </Button>
          </Box>
        </Box>
      </Card>
      <hr></hr>

      <Box sx={{ marginLeft: "400px", marginTop: "20px" }}>
        <Typography variant="h4" sx={{ marginLeft: "150px", marginTop: "1px" }}>
          BOXIFIT(Tonieblack)
        </Typography>
        <Image
          src="/blackbox.jpg"
          alt="blackbox"
          height={400}
          width={400}
          style={{ borderRadius: "12px", marginLeft: "100px" }}
        />
      </Box>

      <Box
        sx={{ marginLeft: "300px", marginTop: "10px", marginBottom: "10px" }}
      >
        <Typography variant="h5">
          The Black Box Fit T-Shirt is a versatile essential for any wardrobe.{" "}
          <br></br>
          Its relaxed, boxy silhouette and deep black hue offer both comfort and
          effortless style. <br></br>
          Perfect for layering or wearing solo, this tee adds a sleek, modern
          touch to your everyday look.
        </Typography>
      </Box>

      <Box sx={{ display: "flex", marginLeft: "600px", marginBottom: "30px" }}>
        <Button
          onClick={() => {
            if (ccount > 0) {
              setCcount(ccount - 1);
            }
          }}
        >
          -
        </Button>
        <Typography variant="h4">{ccount}</Typography>
        <Button
          onClick={() => setCcount(ccount + 1)}
          sx={{ fontWeight: "bold" }}
        >
          +
        </Button>
        <Button sx={{ backgroundColor: "black", color: "white" }}>
          buynow
        </Button>
      </Box>
      <hr></hr>

      <Box sx={{ marginLeft: "400px", marginTop: "20px" }}>
        <Typography variant="h4" sx={{ marginLeft: "150px", marginTop: "1px" }}>
          BOXIFIT(ToxicGreen)
        </Typography>
        <Image
          src="/green.jpg"
          alt="green"
          width={400}
          height={400}
          style={{ borderRadius: "12px", marginLeft: "100px" }}
        />
      </Box>

      <Box
        sx={{ marginLeft: "300px", marginTop: "10px", marginBottom: "10px" }}
      >
        <Typography variant="h5">
          The Green Box Fit T-Shirt is a versatile essential for any wardrobe.{" "}
          <br></br>
          Perfect for layering or wearing on its own, this tee makes everyday
          dressing effortless<br></br>
          Its relaxed, boxy silhouette and deep black hue offer both comfort and
          effortless style. <br></br>
          Perfect for layering or wearing solo, this tee adds a sleek, modern
          touch to your everyday look.
        </Typography>
      </Box>

      <Box sx={{ display: "flex", marginLeft: "600px", marginBottom: "30px" }}>
        <Button
          onClick={() => {
            if (cccount > 0) {
              setCccount(cccount - 1);
            }
          }}
        >
          -
        </Button>
        <Typography variant="h4">{cccount}</Typography>
        <Button
          onClick={() => setCccount(cccount + 1)}
          sx={{ fontWeight: "bold" }}
        >
          +
        </Button>
        <Button sx={{ backgroundColor: "black", color: "white" }}>
          buynow
        </Button>
      </Box>
      <hr></hr>
      <Card
        sx={{
          width: "700px",
          height: "750px",
          backgroundColor: "",
          marginLeft: "350px",
          marginTop:"20px",
          // border:"2px solid black",
         boxShadow: "20px 5px 10px gray "

        }}
      >
        

        <CardContent>
          <Typography variant="h4" sx={{marginLeft:"300px"}}>BOXIFIT</Typography>
          <CardMedia>
            <Image
            src={"/dropgreen.jpg"}
            alt="box"
            width={400}
            height={400}
            style={{marginLeft:"150px",marginTop:"20px"}}/>

          </CardMedia>
          <Typography variant="h5" sx={{marginLeft:"30px"}}>
          The Green Box Fit T-Shirt is a versatile essential for any wardrobe.
          <br></br>
          Perfect for layering or wearing on its own, this tee makes everyday
          dressing effortless<br></br>
          Its relaxed, boxy silhouette and deep black hue offer both comfort and
          effortless style. <br></br>
          Perfect for layering or wearing solo, this tee adds a sleek, modern
          touch to your everyday look.
        </Typography>
        <CardActions sx={{marginLeft:"150px",marginTop:"20px"}}>
          <Button onClick={()=>{
            if(ount>0){
            setOunt(ount-1)}}}>-</Button>
            <Typography>{ount}</Typography>
            <Button onClick={()=>setOunt(ount+1)}>+</Button>
            
          <Button variant="contained" sx={{backgroundColor:"black",color:"white"}}>buynow</Button>
        </CardActions>
        
        </CardContent>
      </Card>
      
    </div>
  );
};

export default Boxfit;
