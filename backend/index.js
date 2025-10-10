// backend/index.js
require('dotenv').config();
const mongoose = require('mongoose');

const { MONGO_URI, PORT = 6007, JWT_SECRET } = process.env;

async function main() {
  try {
    console.log('🔧 Variables cargadas:');
    console.log('  MONGO_URI:', MONGO_URI);
    console.log('  PORT:', PORT);
    console.log('  JWT_SECRET length:', JWT_SECRET ? JWT_SECRET.length : '(no definida)');

    console.log('⏳ Conectando a MongoDB...');
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('✅ Conectado a MongoDB');

    await mongoose.connection.close();
    console.log('🔌 Conexión cerrada. Todo listo ✅');
  } catch (err) {
    console.error('❌ Error conectando a MongoDB:');
    console.error(err.message);
    process.exit(1);
  }
}

main();
