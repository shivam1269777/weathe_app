import {useState} from "react";
import Search from "./Search";
import Weatherinfo from "./weatherinfo";
export default function Weathermain(){
let [weatherinfo,setWeatherinfo]=useState({
    city_name:"Delhi",
feels_like:291.07,
grnd_level :988,
humidity :77,
pressure :1013,
sea_level :1013,
temp :291.2,
temp_max :291.2,
temp_min :291.2,
weather :"mist" });

let infoupdate=(result)=>{
setWeatherinfo(result);
}
return(
    <div>
        <h2 style={{textAlign:"center"}}>Weather information by shivam</h2>
        <Search infoupdate={infoupdate}/>
        <Weatherinfo info={weatherinfo}/>
    </div>
);

}