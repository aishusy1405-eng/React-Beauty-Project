const express=require("express")
const cors=require("cors")

const app=express()
app.use(cors())
app.use(express.json())

let products=[]
let id=1

app.get("/products",(req,res)=> res.json(products))

app.post("/products",(req,res)=>{
 const p={id:id++,...req.body}
 products.push(p)
 res.json(p)
})

app.put("/products/:id",(req,res)=>{
 products=products.map(p=>p.id==req.params.id?{...p,...req.body}:p)
 res.json("updated")
})

app.delete("/products/:id",(req,res)=>{
 products=products.filter(p=>p.id!=req.params.id)
 res.json("deleted")
})

app.listen(5000,()=> console.log("Server running 5000"))