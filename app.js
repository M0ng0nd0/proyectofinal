const mongoose = require('mongoose');
const url = 'mongodb://localhost/universidad';

mongoose.connect(url,{
    useNewUrlParser:true,
    useCreateIndex:true,
    useUnifiedTopology:true,
    usefindAndModify:false,
})

.then(()=>console.log('Base de datos conectada'))
.catch((e)=>console.log('Se detecto un error en la conexion:'+e))

const { Schema } = mongoose;

const useasignaturas = new Schema({

    _id:String,
    materia:String,
    creditos:String

});

const ModeloAsig = mongoose.model ('asingnaturas', useasignaturas);

const listar = async () => {
    const Listarsig = await ModeloAsig.find()
    console.log(Listarsig)
}

listar();
