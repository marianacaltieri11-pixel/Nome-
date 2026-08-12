
    let listaDeNomes = [];

    
    function adicionarNome() {
        const input = document.getElementById('inputNome');
        const nome = input.value.trim();

        if (nome === "") {
            alert("Por favor, digite um nome válido.");
            return;
        }

        listaDeNomes.push(nome);
        input.value = ""; 
        alert('Nome adicionado com sucesso!');
    }

    function listarNomes() {
        const ul = document.getElementById('listaNomesVisual');
        ul.innerHTML = ""; 

        if (listaDeNomes.length === 0) {
            ul.innerHTML = "<li>Nenhum nome cadastrado ainda.</li>";
            return;
        }

        listaDeNomes.forEach(nome => {
            const li = document.createElement('li');
            li.textContent = nome;
            ul.appendChild(li);
        });
    }

   
    function buscarNome() {
        const input = document.getElementById('inputBusca');
        const nomeBuscado = input.value.trim();
        const resultadoDiv = document.getElementById('resultadoBusca');

        if (nomeBuscado === "") {
            resultadoDiv.style.color = "red";
            resultadoDiv.textContent = "Digite um nome para buscar.";
            return;
        }

       const encontrado = listaDeNomes.some(nome => nome.toLowerCase() === nomeBuscado.toLowerCase());

        if (encontrado) {
            resultadoDiv.style.color = "green";
            resultadoDiv.textContent = 'O nome foi encontrado!';
        } else {
            resultadoDiv.style.color = "red";
            resultadoDiv.textContent = 'O nome NÃO foi encontrado.';
        }
    }