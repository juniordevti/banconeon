const { Pool } = require('pg');
require('dotenv').config();

// Procura por qualquer uma das duas nomes de variáveis comuns
const dbUrl = process.env.DATABASE_URL || process.env.NEON_DATABASE_URL;

let pool = null;

if (dbUrl) {
    pool = new Pool({
        connectionString: dbUrl,
        ssl: {
            rejectUnauthorized: false
        }
    });

    console.log("Sucesso! Conectado ao Neon (PostgreSQL)");
} else {
    console.error("ERRO CRÍTICO: Não encontramos a DATABASE_URL no seu arquivo .env!");
}

module.exports = pool;
