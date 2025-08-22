import { Sequelize, DataTypes } from "sequelize";

const sequelize=new Sequelize('db_mobil','root','', {hosts:'localhost',dialect:'mysql'});

sequelize.authenticate()
 .then(()=>{
    console.log("Connection to database");
 })
  .catch((err)=>{
    console.error("Failed connect to database", err.message);
  })

export {sequelize, DataTypes};
