import express from "express";
import cors from "cors";
import libroRoutes from './routes/libroRoutes.js';
import {dbConnect} from './config/db.js';
import 'dotenv/config';

const app = express();  
app.use(cors());
app.use(express.json());

try {
    // Libros: id, title, isbn, pageCount.
    // Ruta base: http://localhost:3000/libros
    app.use('/libros',libroRoutes);

    const PORT = process.env.PORT;
    app.listen(PORT,()=>{
        console.log(`http://localhost:${PORT}`)
    });

    //Establecer conección con la BD.
    dbConnect();  
    
} catch (error) {
    console.log(`Se presentó un error: ${error}`);
}
