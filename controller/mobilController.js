import Mobil from "../model/mobil.js";

class MobilController{
    
    async getAll(req, res){
        try{
            const mobil=await Mobil.findAll();
            res.status(200).json({
                message:"Get all mobil successufully",
                data: mobil

            });
        }
        catch(error){
            res.status(500).json({
                message:"Error fetching mobil",error: error.message});
        }
    }

    async getOne(req,res){
        try{
            const mobil=await Mobil.findByPk(req.params.id);
            if(!mobil){
                return res.status(404).json({mesaage:"Mobil not found"});
            }
            res.status(200).json({
                message:"Get mobil successfully",
                data:mobil
            });
        }
        catch (error){
            res.status(500).json({message:"Error fetching mobil", error: error.message})
        }
    }

    async create(req,res){
        try{
            const mobil=await Mobil.create(req.body);
            res.status(201).json({
                message:"Mobil created successfully",
                data:mobil
            });
        }
        catch(error){
                res.status(500).json({message:"Error creating mobil", error:error.message});
            }
    }

    async update(req,res){
        try{
            const mobil=await Mobil.findByPk(req.params.id);
            if (!mobil){
                return res.status(404).json({message:"mobil not found"});
            }
            await mobil.update(req.body);
            res.status(200).json({
                message:"Mobil updated successfully",
                data:mobil
            });
        }
        catch(error){
            res.status(500).json({
                message: "Error updatating barang",error:error.message});
        }
    }

    async delete(req,res){
        try{
            const mobil=await Mobil.findByPk(req.params.id);
            if (!mobil){
                return res.status(404).json({message:"barang not found"});
            }
            await mobil.destroy();
            res.status(200).json({mesaage:"Mobil deleted successfully"});
        }
        catch (error){
            res.status(500).json({message:"Error deleting mobil", error: error.message});
        }
    }
}

export default new MobilController();







