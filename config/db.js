import mongoose from "mongoose";
import 'dotenv/config';

export const dbConnect = async ()=>{
    try{
    
     await mongoose.connect(process.env.DB_STRING);
     console.log('******* CONEXIÓN CON LA BD EXITOSA ********');
      
    }catch(error){
        console.log('******* ERROR EN LA CONEXIÓN : ' + error);
    }
};

export default dbConnect;
