// app-2.jsx
// UPDATED VERSION (v2)
// - Employee code only (no emails)
// - Employee, Manager and Leader dashboards
// - Submitted Date
// - Approval Date
// - Employee History table
// - Leader summary cards

import React,{useState} from "react";
import {
AppBar,Toolbar,Typography,Container,Paper,Button,Box,
TextField,MenuItem,Card,CardContent,Chip,Grid,
Table,TableHead,TableRow,TableCell,TableBody
} from "@mui/material";

const FY="2026-27";
const aspirations=[
{title:"Transfer",sub:["Gurugram","Pune","Bhubaneswar","Bengaluru"]},
{title:"Promotion",sub:["JL-6A","JL-6B","JL-7A","JL-7B"]}
];

const now=()=>new Date().toLocaleDateString();

export default function App(){

const [tab,setTab]=useState("employee");
const [employeeCode,setEmployeeCode]=useState("");
const [managerCode,setManagerCode]=useState("");
const [managerLogin,setManagerLogin]=useState("");
const [asp,setAsp]=useState("");
const [sub,setSub]=useState("");

const [requests,setRequests]=useState([
{
id:1,
financialYear:"2025-26",
employeeCode:"EMP1001",
managerCode:"MGR100",
aspiration:"Transfer",
subcategory:"Pune",
submittedDate:"10/06/2025",
approvalDate:"15/06/2025",
status:"Approved",
reason:""
}
]);

const employeeHistory=requests.filter(r=>r.employeeCode===employeeCode);

const submit=()=>{
 if(!employeeCode||!managerCode||!asp||!sub){
   alert("Complete all fields");
   return;
 }
 setRequests([...requests,{
   id:Date.now(),
   financialYear:FY,
   employeeCode,
   managerCode,
   aspiration:asp,
   subcategory:sub,
   submittedDate:now(),
   approvalDate:"",
   status:"Pending",
   reason:""
 }]);
 alert("Submitted");
};

const updateStatus=(id,status)=>{
 let reason="";
 if(status==="Rejected"){
   reason=prompt("Reason for rejection");
   if(!reason) return;
 }
 setRequests(requests.map(r=>r.id===id?{
   ...r,
   status,
   reason,
   approvalDate:now()
 }:r));
};

const chip=(s)=><Chip label={s}
color={s==="Approved"?"success":s==="Rejected"?"error":"warning"}/>;


return(
<>
<AppBar position="static">
<Toolbar>
<Typography sx={{flexGrow:1}} variant="h6">
Employee Aspiration Management System
</Typography>

<Button color="inherit" onClick={()=>setTab("employee")}>Employee</Button>
<Button color="inherit" onClick={()=>setTab("manager")}>Manager</Button>
<Button color="inherit" onClick={()=>setTab("leader")}>Leader / HR</Button>

</Toolbar>
</AppBar>

<Container maxWidth="lg" sx={{mt:4}}>
<Paper sx={{p:4}}>

{tab==="employee"&&<>
<Typography variant="h5">Employee Dashboard</Typography>

<TextField
fullWidth
margin="normal"
label="Employee Code"
value={employeeCode}
onChange={e=>setEmployeeCode(e.target.value)}
/>

<TextField
select
fullWidth
margin="normal"
label="Aspiration"
value={asp}
onChange={e=>{setAsp(e.target.value);setSub("");}}
>
{aspirations.map(a=><MenuItem key={a.title} value={a.title}>{a.title}</MenuItem>)}
</TextField>

{asp&&(
<TextField
select
fullWidth
margin="normal"
label="Sub Category"
value={sub}
onChange={e=>setSub(e.target.value)}
>
{aspirations.find(a=>a.title===asp)?.sub.map(s=><MenuItem key={s} value={s}>{s}</MenuItem>)}
</TextField>
)}

<TextField
fullWidth
margin="normal"
label="Manager Employee Code"
value={managerCode}
onChange={e=>setManagerCode(e.target.value)}
/>

<Button variant="contained" fullWidth sx={{mt:2}} onClick={submit}>
Submit Aspiration
</Button>

<Typography variant="h6" sx={{mt:4}}>
Aspiration History
</Typography>

<Table>
<TableHead>
<TableRow>
<TableCell>FY</TableCell>
<TableCell>Aspiration</TableCell>
<TableCell>Sub Category</TableCell>
<TableCell>Submitted</TableCell>
<TableCell>Approved</TableCell>
<TableCell>Status</TableCell>
</TableRow>
</TableHead>
<TableBody>
{employeeHistory.map(r=>(
<TableRow key={r.id}>
<TableCell>{r.financialYear}</TableCell>
<TableCell>{r.aspiration}</TableCell>
<TableCell>{r.subcategory}</TableCell>
<TableCell>{r.submittedDate}</TableCell>
<TableCell>{r.approvalDate||"--"}</TableCell>
<TableCell>{chip(r.status)}</TableCell>
</TableRow>
))}
</TableBody>
</Table>

</>}

{tab==="manager"&&<>
<Typography variant="h5">Manager Dashboard</Typography>

<TextField
fullWidth
margin="normal"
label="Manager Employee Code"
value={managerLogin}
onChange={e=>setManagerLogin(e.target.value)}
/>

{requests.filter(r=>r.managerCode===managerLogin).map(r=>(
<Card key={r.id} sx={{mt:2}}>
<CardContent>
<Typography variant="h6">{r.employeeCode}</Typography>
<Typography>{r.aspiration} - {r.subcategory}</Typography>
<Typography>Submitted : {r.submittedDate}</Typography>
<Box sx={{my:2}}>{chip(r.status)}</Box>

{r.status==="Pending"&&<>
<Button variant="contained" color="success" onClick={()=>updateStatus(r.id,"Approved")}>Approve</Button>
<Button sx={{ml:2}} variant="contained" color="error" onClick={()=>updateStatus(r.id,"Rejected")}>Reject</Button>
</>}
</CardContent>
</Card>
))}
</>}

{tab==="leader"&&<>
<Typography variant="h5" gutterBottom>Leader / HR Dashboard</Typography>

<Grid container spacing={2} sx={{mb:3}}>
{[
["Total",requests.length],
["Pending",requests.filter(r=>r.status==="Pending").length],
["Approved",requests.filter(r=>r.status==="Approved").length],
["Rejected",requests.filter(r=>r.status==="Rejected").length]
].map(c=>(
<Grid item xs={3} key={c[0]}>
<Card>
<CardContent>
<Typography>{c[0]}</Typography>
<Typography variant="h4">{c[1]}</Typography>
</CardContent>
</Card>
</Grid>
))}
</Grid>

<Button variant="outlined" sx={{mb:2}}>Download Excel</Button>

<Table>
<TableHead>
<TableRow>
<TableCell>Employee</TableCell>
<TableCell>FY</TableCell>
<TableCell>Aspiration</TableCell>
<TableCell>Sub Category</TableCell>
<TableCell>Manager</TableCell>
<TableCell>Submitted</TableCell>
<TableCell>Approved</TableCell>
<TableCell>Status</TableCell>
</TableRow>
</TableHead>

<TableBody>
{requests.map(r=>(
<TableRow key={r.id}>
<TableCell>{r.employeeCode}</TableCell>
<TableCell>{r.financialYear}</TableCell>
<TableCell>{r.aspiration}</TableCell>
<TableCell>{r.subcategory}</TableCell>
<TableCell>{r.managerCode}</TableCell>
<TableCell>{r.submittedDate}</TableCell>
<TableCell>{r.approvalDate||"--"}</TableCell>
<TableCell>{chip(r.status)}</TableCell>
</TableRow>
))}
</TableBody>

</Table>

</>}

</Paper>
</Container>
</>
);

}