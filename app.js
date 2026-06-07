const express=require('express')
const app=express();
const parsing=require('body-parser')
app.get("/",(req,res,next)=>{
  console.log("home page",req.method)

  res.send("handeling")

})
app.get("/contact-page",(req,res,next)=>{
  console.log("contact us",req.method)
  res.send(` <html>
      <head><title>Login</title></head>
      <body>

      <h2>Enter Details</h2>

      <form action="/submit" method="POST">
        <input type="text" name="username" placeholder="Username"><br><br>
        <input type="number" name="age" placeholder="Age"><br><br>

        <input type="radio" name="gender" value="male"> Male
        <input type="radio" name="gender" value="female"> Female<br><br>

        <button type="submit">Submit</button>
      </form>

      <br>
      <a href="/user">View Users</a>

      </body>
      </html>
    
    `)
    console.log()
})
app.use(parsing.urlencoded())
app.post("/submit",(req,res,next)=>{
  console.log(req.body)
  next()

})

app.post("/submit",(req,res,next)=>{
  console.log("recieved form data")
  res.send("<h1>form submitted</h1>")





})





const port=9001
app.listen(port,()=>{
  console.log(`server running on http://localhost:${port}`)
})
