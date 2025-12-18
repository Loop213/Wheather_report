import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';


export default function SearchBox({updateInfo}){
     let [city,setCity]=useState("");
     let [error,setError]=useState(false);
    let API_URL="https://api.openweathermap.org/data/2.5/weather";
    let API_KEY="b4e58f4ae6dd0d32517633c2805e33a7";

    let getInfoWeather= async()=>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&unit=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        let result = {
            city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            feelslike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,
        }; 
        console.log(result);
        return result;

        }catch(error){
            throw error;
    }
}
   

    let handleChange= (event)=>{
        setCity(event.target.value);
    }
    let handleSubmit=async(event)=>{
        try{
        event.preventDefault();
        console.log(city);
        setCity("");
       let newInfo =  await getInfoWeather();
       updateInfo(newInfo);
        }catch(error){
        setError(true);
    }
}

    return (
        <div>
            <form onSubmit={handleSubmit}>
            <TextField 
                id="city" 
                label="city name" 
                variant="outlined"  
                required
                value={city}
                onChange={handleChange}
                />
                <br /><br />
            <Button
                variant="contained"
                type="submit">Send</Button>
                {error && <p>No Such Place Found !</p>}
            </form>

        </div>
    )
}