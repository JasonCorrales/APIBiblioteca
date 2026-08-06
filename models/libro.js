import mongoose from "mongoose";

export const libroSchema = new mongoose.Schema({
   title: { 
        type: String, 
        required: true, 
        unique: true 
   },
    isbn:{
        type:Number 
    },
    pageCount:{
        type: Number
    }
},
{
    timestamps: true,
    versionKey: false,
});

export default mongoose.model('libros',libroSchema);