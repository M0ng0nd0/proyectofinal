const mongoose = require('mongoose');
const url = 'mongodb://localhost/universidad';

mongoose.connect(url,{})
.then(()=>console.log('Base de datos conectada'))
.catch((e)=>console.log('Se detecto un error en la conexion: '+e))
