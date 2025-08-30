import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./weatherinfo.css";
export default function Weatherinfo({info}){

const url_image ="https://images.unsplash.com/photo-1558424087-4abfbbc7714b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZnJlZSUyMGltYWdlJTIwb2YlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
const hot="https://media.istockphoto.com/id/669339266/photo/sand-dunes-at-sunset.webp?a=1&b=1&s=612x612&w=0&k=20&c=obmQAjdStruz1oHclPxlgNrvz3uA9reeKXCHYKcWEbk=";
const rain="https://images.unsplash.com/photo-1514632595-4944383f2737?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZyZWUlMjBpbWFnZSUyMG9mJTIwaG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
const cold="https://plus.unsplash.com/premium_photo-1669050065747-53252b7d22a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZyZWUlMjBpbWFnZSUyMG9mJTIwY29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
return(
<div className='info'>
  <h1>WeatherInfo-{info.city_name}</h1>
  <Card sx={{ maxWidth: 345 }}>
  <CardMedia
    sx={{ height: 140 }}
    image={info.humidity>80?rain:info.temp>15?hot:cold}
  />
  <CardContent>
    <Typography gutterBottom variant="h7" component="div">
    <div>City= <span style={{color:"blue"}}>{info.city_name}</span> </div>
          <div>Ground Level= <span style={{color:"red"}} >{info.grnd_level}</span>&deg;C</div>
          <div>Humidity= <span style={{color:"red"}}>{info.humidity}</span>&deg;C</div>
          <div>Pressure= <span style={{color:"red"}}>{info.pressure}</span>&deg;C</div>
          <div>Sea Level= <span style={{color:"red"}}>{info.sea_level}</span>&deg;C</div>
          <div>Temreature= <span style={{color:"red"}}>{info.temp}</span>&deg;C</div>
          <div>Maximum Temperature=<span style={{color:"red"}}>{info.temp_max}</span> &deg;C</div>
          <div>Minimum Temperature=<span style={{color:"red"}}>{ info.temp_min}</span>&deg;C</div>
          <div>The Weather can be described as {info.weather} and feels like {info.feels_like}&deg;C</div>
        
    </Typography>
    </CardContent>
</Card>
</div>
);}