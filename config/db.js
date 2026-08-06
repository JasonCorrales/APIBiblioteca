import mongoose from "mongoose";
const URL='mongodb+srv://jcorralesdb:JJf8yC79OMEBltzP@clusterc22026.yox7clu.mongodb.net/SistemaLibreria?appName=CLUSTERC22026';

export const dbConnect = async ()=>{
    try{
    
     await mongoose.connect(URL);
     console.log('******* CONEXIÓN CON LA BD EXITOSA ********');
      
    }catch(error){
        console.log('******* ERROR EN LA CONEXIÓN : ' + error);
    }
};

export default dbConnect;