// import fs from "fs/promises"
// import http from "http"
// import path from "path"

const fs = require("fs").promises
const path = require("path")

async function findAll()
{
    try{
        const filePath = path.join(__dirname, "../data", "products.json")
        const products = await fs.readFile(filePath, "utf-8")
        // res.end(products)
        console.log(products)
    }catch(e){
        // res.end("erreur lors de la lecture du fichier")
        console.log(e)
    }
}


async function findById(id)
{
    try{
        const filePath = path.join(__dirname, "../data", "products.json")
        const products = await fs.readFile(filePath, "utf-8")
        const product = null
        products.forEach( e => {
           if (e.id === id) 
                product = e
        });
        // res.end(product)
        console.log(product)

    }catch(e){
        // res.end("erreur:", e)
        console.log("erreur:", e)
    }
}

async function create(data)
{
    const filePath = path.join(__dirname, "../data", "products.json")
    const products = await fs.readFile(filePath, "utf-8")
    // const newId = Math.max(0, ...products.map( p => p.id)) + 1
    const n = products.length > 0 ? Math.max(...products.map(p => p.id))+1 : 0

    const newProduct = {
        'id': newId,
        'name': data.name,
        'price': data.price,
        'stock': data.stock,
        'category': data.category
    }

    products.push(newProduct)
    await fs.writeFile(filePath, JSON.stringify(products,null,2), "utf-8")
    // res.end("Le produit a bien ete enregistre")
    console.log("Le produit a bien ete enregistre")
}

async function update(id, data)
{
    try{
        const filePath = path.join(__dirname, "data", "products.json")
        const products = await fs.readFile(filePath, "utf-8")
        const product = null
        products.forEach( e => {
           if (e.id === id) 
           {
            e.name = data.name
            e.price = data.price
            e.stock = data.stock
            e.category = data.category
            product = e
           }
        });
        await fs.writeFile(filePath, JSON.stringify(products,null,2), "utf-8")
        console.log(product)

    }catch(e){
        // res.end("erreur:", e)
        console.log("erreur:", e)
    }
}

async function remove(id) 
{
    
}



module.exports = {findAll,findById,create,update}