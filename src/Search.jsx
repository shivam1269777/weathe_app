
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import"./search.css"
import {useState} from 'react';
export default function Search({infoupdate}){
    let [city,setCity]=useState("");
    let [error,setError]=useState(false);
let URL="https://api.openweathermap.org/data/2.5/weather";
let API_key="55a9fc76a4ececdf67f22060fbb9335f";

let weatherinfo= async()=>{
try{let response=await fetch(`${URL}?q=${city}&appid=${API_key}&units=metric`);
let jsonresponse= await response.json();


let result={
    city_name:city,
    feels_like:jsonresponse.main.feels_like,
grnd_level:jsonresponse.main.grnd_level,
humidity:jsonresponse.main.humidity,
pressure:jsonresponse.main.pressure,
sea_level:jsonresponse.main.sea_level,
temp:jsonresponse.main.temp,
temp_max:jsonresponse.main.temp_max,
temp_min:jsonresponse.main.temp_min,
weather:jsonresponse.weather[0].description
};
console.log(result);
return result;}
catch(err){
    throw err;
}
};



    let handleChange=(event)=>{
        setCity(event.target.value);
    };

    let handleSubmit=async(event)=>{
      try{ event.preventDefault();
       setCity("");
       setError(false);
     let upweather=  await weatherinfo();
     infoupdate(upweather);}
     catch(err){
        setError(true);
     }
     
    };

    return(
        <div className='search'>
            <h1>Weather Search</h1>
           
            <form onSubmit={handleSubmit}>
            <TextField id="city" label="City-Name" variant="outlined" required value={city} onChange={handleChange}/>
            <br></br><br></br>
           <span style={{color:"red"}}>{error && "Information about this place is not exist"};</span> 
            <br></br>
            <Button variant="contained" type="submit">
        SHARE
      </Button>
     
            </form>
        </div>
    );
}