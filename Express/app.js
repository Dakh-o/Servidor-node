const express = require(`express`);

const app = express();

app.get("/",(req,res)=>{

    res.send("Aqui se muestra un texto plano de tarea con Express");
});

const port = 3025;

app.listen(port,()=>{
    console.log(`Server: http://localhost:${port}`)
});