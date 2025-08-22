import { sequelize, DataTypes } from "../config/connection.js";

const Mobil = sequelize.define('data_mobil',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey:true
    },
    nama_mobil:{
        type:DataTypes.STRING,
        allowNull:false
    },
    tipe_mobil:{
        type:DataTypes.STRING,
        allowNull:false
    },
    harga_mobil:{
        type:DataTypes.BIGINT,
        allowNull:true
    }

})

export default Mobil;