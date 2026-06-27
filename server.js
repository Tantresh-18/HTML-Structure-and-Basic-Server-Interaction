const express=require('express');
const path=require('path');
const app=express();

app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

app.get('/',(req,res)=>{
  res.sendFile(path.join(__dirname,'index.html'));
});

app.post('/submit',(req,res)=>{
  res.render('result',{user:req.body});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>console.log(`http://localhost:${PORT}`));
