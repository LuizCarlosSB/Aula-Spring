// Espera o HTML carregar antes de executar
document.addEventListener('DOMContentLoaded', () => {

    const tabelaCorpo = document.getElementById('tabela-pessoas');
    const form = document.getElementById('form-cadastro');

    // 1. Função para CARREGAR as pessoas da API
    async function carregarPessoas() {
        // Limpa a tabela antes de carregar
        tabelaCorpo.innerHTML = ''; 

        try {
            // Faz a requisição GET para a API
            const response = await fetch('/api/pessoas');
            if (!response.ok) {
                throw new Error('Erro ao buscar pessoas');
            }
            const pessoas = await response.json();

            // Popula a tabela
            pessoas.forEach(pessoa => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${pessoa.id}</td>
                    <td>${pessoa.nome}</td>
                    <td>${pessoa.idade}</td>
                `;
                tabelaCorpo.appendChild(tr);
            });

        } catch (error) {
            console.error('Erro:', error);
            tabelaCorpo.innerHTML = '<tr><td colspan="3">Erro ao carregar dados.</td></tr>';
        }
    }

    // 2. Função para CADASTRAR uma nova pessoa via API
    form.addEventListener('submit', async (evento) => {
        evento.preventDefault(); // Impede o recarregamento da página

        const nome = document.getElementById('nome').value;
        const idade = document.getElementById('idade').value;

        const novaPessoa = {
            nome: nome,
            idade: parseInt(idade)
        };

        try {
            const response = await fetch('/api/pessoas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(novaPessoa)
            });

            if (!response.ok) {
                throw new Error('Erro ao cadastrar pessoa');
            }

            // Limpa o formulário e recarrega a lista
            form.reset();
            carregarPessoas(); 
            alert('Pessoa cadastrada com sucesso!');

        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao cadastrar pessoa.');
        }
    });

    // Carrega a lista de pessoas assim que a página abre
    carregarPessoas();
});