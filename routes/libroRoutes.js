import express from 'express';
import libroController from '../controllers/libroController.js';

const router = express.Router();

router.get('/',libroController.listarLibros);
router.get('/:id',libroController.buscarLibroByID);
router.post('/',libroController.registrarLibro);
router.put('/:id',libroController.modificarLibro);
router.delete('/:id',libroController.eliminarLibro);

export default router;