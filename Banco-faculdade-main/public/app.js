const balanceDisplay = document.getElementById("balance");
const amountInput = document.getElementById("amount");
const depositBtn = document.getElementById("deposit-btn");
const withdrawBtn = document.getElementById("withdraw-btn");
const transactionList = document.getElementById("transaction-list");

// Obtém o CPF do usuário logado
const currentUserCPF = localStorage.getItem('currentUserCPF');
console.log("Usuário Logado CPF:", currentUserCPF);

const login = document.getElementById("login");

login.addEventListener("input", function () {
    let valor = this.value.replace(/\D/g, "").slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    this.value = valor;
});

// Update Balance from Neon Server
async function updateBalance() {
    if (!currentUserCPF) {
        console.warn("Nenhum CPF encontrado no localStorage. Faça login novamente.");
        return;
    }

    try {
        const response = await fetch(`/api/balance/${currentUserCPF}`);
        if (!response.ok) throw new Error("Erro ao buscar saldo no Neon");
        const data = await response.json();

        balanceDisplay.textContent = parseFloat(data.balance).toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    } catch (err) {
        console.error("Erro ao carregar o saldo:", err);
    }
}

function appendTransaction(type, amount) {
    const li = document.createElement("li");
    li.className = `transaction-item ${type}`;
    const date = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    li.innerHTML = `
        <span>${type === 'deposit' ? 'Depósito' : 'Saque'} - ${date}</span>
        <span>${type === 'deposit' ? '+' : '-'} R$ ${parseFloat(amount).toFixed(2)}</span>
    `;
    transactionList.prepend(li);
}

// Handle Transactions with Neon
async function handleTransaction(type) {
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        alert("Por favor, insira um valor válido.");
        return;
    }

    if (!currentUserCPF) {
        alert("Erro: Você não parece estar logado corretamente. Por favor, saia e entre novamente.");
        return;
    }

    console.log(`Tentando ${type}:`, { cpf: currentUserCPF, amount });

    try {
        const response = await fetch(`/api/${type}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cpf: currentUserCPF, amount })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Falha na transação");
        }

        // Sucesso
        alert(`${type === 'deposit' ? 'Depósito' : 'Saque'} realizado com sucesso!`);
        appendTransaction(type, amount);
        amountInput.value = "";
        await updateBalance();

    } catch (err) {
        console.error(`Erro no ${type}:`, err);
        alert("Erro no Neon: " + err.message);
    }
}

depositBtn.addEventListener("click", () => handleTransaction("deposit"));
withdrawBtn.addEventListener("click", () => handleTransaction("withdraw"));

if (currentUserCPF) {
    updateBalance();
}
