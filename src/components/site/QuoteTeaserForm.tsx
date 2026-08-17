import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock, MapPin, Users } from "lucide-react";

export function QuoteTeaserForm({ defaultPickup="", defaultDropoff="" }:{defaultPickup?:string;defaultDropoff?:string}={}){
 const navigate=useNavigate(); const [pickup,setPickup]=useState(defaultPickup); const [dropoff,setDropoff]=useState(defaultDropoff); const [date,setDate]=useState(""); const [time,setTime]=useState(""); const [pax,setPax]=useState("1");
 const onSubmit=(e:FormEvent)=>{e.preventDefault();navigate({to:"/book",search:{pickup,dropoff,date,time,pax}})};
 return <form onSubmit={onSubmit} className="grid gap-4 rounded-[20px] border border-black/[.065] bg-white p-5 shadow-[0_24px_75px_rgba(0,0,0,.065)] md:p-6 xl:grid-cols-[1.35fr_1.35fr_.8fr_.72fr_.58fr_auto] xl:items-end">
   <Field label="Pickup" icon={<MapPin/>}><input className="input-native" value={pickup} onChange={e=>setPickup(e.target.value)} placeholder="Address, airport or postcode" required/></Field>
   <Field label="Destination" icon={<MapPin/>}><input className="input-native" value={dropoff} onChange={e=>setDropoff(e.target.value)} placeholder="Where are you going?" required/></Field>
   <Field label="Date" icon={<Calendar/>}><input className="input-native" type="date" value={date} onChange={e=>setDate(e.target.value)} required/></Field>
   <Field label="Time" icon={<Clock/>}><input className="input-native" type="time" value={time} onChange={e=>setTime(e.target.value)} required/></Field>
   <Field label="Passengers" icon={<Users/>}><select className="input-native" value={pax} onChange={e=>setPax(e.target.value)}>{[1,2,3,4,5,6,7,8].map(n=><option key={n}>{n}</option>)}</select></Field>
   <button className="premium-button h-[48px]" type="submit">Continue <ArrowRight className="h-4 w-4"/></button>
 </form>
}
function Field({label,icon,children}:{label:string;icon:React.ReactNode;children:React.ReactNode}){return <label><span className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[.12em] text-black/40"><span className="text-gold [&>svg]:h-3.5 [&>svg]:w-3.5">{icon}</span>{label}</span>{children}</label>}
