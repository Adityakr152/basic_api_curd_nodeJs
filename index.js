
const express=require('express');
const app=express();
app.use(express.json());
userData=[
    {id:1,name:"Rahul",age:20,address:"patna",phone:98347844},
    {id:2,name:"suraj",age:25,address:"amnour",phone:9329394473},
    {id:3,name:"Sudish",age:30,address:"BhaghaKol",phone:944939773},
    {id:4,name:"Ajay",age:40,address:"BhaghaKol",phone:932939773}
];

app.get('/techar',(req,res)=>{
    res.status(200).json(userData);
});


app.post('/techar',(req,res)=>{
      const newData=req.body;
      const id=userData.length+1;
     const data={
        id:id,
        name:newData.name,
        age:newData.age,
        address:newData.address,
        phone:newData.phone
    }
      userData.push(data);
      
    res.status(201).json({massage:"successfully"});
});

app.put('/techar/:id',(req,res)=>{

    const name=req.body.techarName;
    const age=req.body.techarAge;
    const address=req.body.techarAddress;
    const phone=req.body.techarPhone;
    const id =req.params.id

    const techarF={nameKey:name,ageKey:age,addressKey:address,phoneKey:phone,idKey:id};
    if(techarindex==-1){
        return res.status(404).json({message:"techar not found"})
    }
    const techarindex=userData.findIndex(e=>e.idKey==id);
    userData[techarindex]=techarF;
    res.status(200).json({message:"teachar successfully"});                                                     
});

app.delete('/techar/:id',(req,res)=>{
    const id=req.params.id
    const techarindex=userData.findIndex(e=>e.idKey==id);
    if(techarindex==-1){
        return res.status(404).json({message:"techar not found"})
    }

    userData.splice(techarindex,1);
     res.status(200).json({massage:"delect successfully" ,id});
});


app.listen(3000,()=>{
    console.log('server running 3000');
});

