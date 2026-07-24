"use client"

import { useEffect,useState } from "react";
import client  from '../lib/mqtt'

export default function Home() {
  const [message,setMessage] = useState('');
  
useEffect(() => {
  client.on("connect",() => {
    console.log("connected");
    client.subscribe("Class"), (error:unknown) => {
      if(error){
        console.log("Failed to subscribe")
      }else{
        console.log("Subscribed successfully")
      }
    }
    client.on("message", (topic, payload) => {
      setMessage(payload.toString())
    })
  
  }
  )
}, []);

   return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    <h1 style={{color:"maroon"}}>Star & Leila Project</h1>
    <p style={{color:"purple"}}> {message}</p>

    </div>
  );
}