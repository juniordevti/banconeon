require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// --- ROTAS DO BANCO NEON ---

// Criar Conta
app.post('/api/signup', async (req, res) => {
    const { name, cpf, phone, password } = req.body;
    try {
        if (!pool) return res.status(500).json({ message: "Banco não conectado" });

        await pool.query(
            "INSERT INTO users (name, cpf, phone, password, balance) VALUES ($1, $2, $3, $4, $5)",
            [name, cpf, phone, password, 0.00]
        );

        res.json({ success: true });
    } catch (err) {
        console.error("Erro no Signup:", err.message);
        if (err.code === '23505') {
            return res.status(400).json({ message: "Este CPF já possui uma conta no Neon." });
        }
        res.status(500).json({ message: "Erro ao criar conta" });
    }
});

// Login
app.post('/api/login', async (req, res) => {
    const { cpf, password } = req.body;
    try {
        if (!pool) return res.status(500).json({ message: "Banco não conectado" });

        const result = await pool.query(
            "SELECT name, cpf, balance FROM users WHERE cpf = $1 AND password = $2",
            [cpf, password]
        );

        if (result.rows.length > 0) {
            res.json({ success: true, user: result.rows[0] });
        } else {
            res.status(401).json({ message: "CPF ou senha incorretos." });
        }
    } catch (err) {
        console.error("Erro no Login:", err.message);
        res.status(500).json({ message: "Erro interno no servidor" });
    }
});

// Buscar Saldo
app.get('/api/balance/:cpf', async (req, res) => {
    try {
        const { cpf } = req.params;
        const result = await pool.query("SELECT balance FROM users WHERE cpf = $1", [cpf]);
        if (result.rows.length > 0) {
            res.json({ balance: result.rows[0].balance });
        } else {
            res.status(404).json({ message: "Usuário não encontrado" });
        }
    } catch (err) {
        res.status(500).json({ message: "Erro ao buscar saldo" });
    }
});

// Depositar
app.post('/api/deposit', async (req, res) => {
    const { cpf, amount } = req.body;
    try {
        const result = await pool.query(
            "UPDATE users SET balance = balance + $1 WHERE cpf = $2 RETURNING balance",
            [parseFloat(amount), cpf]
        );
        res.json({ balance: result.rows[0].balance });
    } catch (err) {
        console.error("Erro no Depósito:", err.message);
        res.status(500).json({ message: "Erro ao processar depósito" });
    }
});

// Sacar
app.post('/api/withdraw', async (req, res) => {
    const { cpf, amount } = req.body;
    try {
        // Verifica saldo atual
        const check = await pool.query("SELECT balance FROM users WHERE cpf = $1", [cpf]);
        if (!check.rows[0] || parseFloat(check.rows[0].balance) < parseFloat(amount)) {
            return res.status(400).json({ message: "Saldo insuficiente!" });
        }

        const result = await pool.query(
            "UPDATE users SET balance = balance - $1 WHERE cpf = $2 RETURNING balance",
            [parseFloat(amount), cpf]
        );
        res.json({ balance: result.rows[0].balance });
    } catch (err) {
        console.error("Erro no Saque:", err.message);
        res.status(500).json({ message: "Erro ao processar saque" });
    }
});

app.listen(PORT, () => {
    console.log(`Sucesso! Neon Bank rodando em http://localhost:${PORT}`);
});
