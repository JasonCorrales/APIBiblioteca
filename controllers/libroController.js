import Libro from '../models/libro.js';

export const listarLibros = async (req,res)=>{
  try{

    const listaLibros = await Libro.find().sort({title:1});
    res.status(200).json(listaLibros);

  }catch(error){
      res.status(500).send(error);
  }
};

export const buscarLibroByID = async (req,res)=>{
  try{
    const {id} = req.params;
    const libroEncontrado = await Libro.findById(id);
    
    if(libroEncontrado){
        res.status(200).json(libroEncontrado);
    }else{
        res.status(400).json(
            {
                "Status": 0,
                "message":"El id del libro indicado no existe en el sistema"
        });
    }  

  }catch(error){
      res.status(500).send(error);
  }
};

export const registrarLibro = async (req,res)=>{
 try{

    const libroNuevo = await Libro.create(req.body);
    res.status(201).json(libroNuevo);

  }catch(error){
      res.status(500).send(error);
  }
};

export const modificarLibro = async(req,res)=>{
  try{

    const {id} = req.params;
    const libroModificado = await Libro.findByIdAndUpdate(id,req.body);

    res.status(200).json(libroModificado);

  }catch(error){
      res.status(500).send(error);
  }
};

export const eliminarLibro = async (req,res)=>{
  try{
    const {id} = req.params;
    await Libro.findByIdAndDelete(id);  

    return res.status(200).json({
            mensaje: `El libro con el id ${id} fue eliminado exitosamente!`
    });

  }catch(error){
      res.status(500).send(error);
  }
};

export default {
    listarLibros, 
    buscarLibroByID,
    registrarLibro,
    modificarLibro,
    eliminarLibro
}