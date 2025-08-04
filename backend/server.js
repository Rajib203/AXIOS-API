import express from 'express'

const app=express()

app.get('/api/products',(req,res)=>{

    const products=[
        {
            id:1,
            name:"rajib",
            price:2000
        },
         {
            id:2,
            name:"metal",
            price:200
        },
         {
            id:3,
            name:"rajiya",
            price:2000
        },
         {
            id:4,
            name:"rojina",
            price:20
        }
    ]

    //http://localhost:3000/api/products?search=metal
    if(req.query.search)
    {
        const filterProducts=products.filter(product=>product.name.includes(req.query.search));
        res.send(filterProducts);
        return;
    }

    setTimeout(()=>{
        res.send(products);
    },3000)
})

const port=process.env.PORT || 3000;

app.listen(port,()=>{
    console.log(`server running on ${port}`)
})