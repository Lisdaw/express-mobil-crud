import express from 'express';
import MobilController from '../controller/mobilController.js';

const router=express.Router();

router.get("/mobil", MobilController.getAll);
router.get("/mobil/:id", MobilController.getOne);
router.post('/mobil-tambahdata',MobilController.create);
router.put('/mobil-update/:id', MobilController.update);
router.delete('/mobil-delete/:id', MobilController.delete);

export default router;



























