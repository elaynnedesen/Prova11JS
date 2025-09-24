// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleção de elementos do DOM
    const form = document.getElementById('cadastroForm');
    const listaDados = document.getElementById('listaDados');
    const btnLimparLista = document.getElementById('btnLimparLista');
    
    // Campos do formulário
    const campoNome = document.getElementById('nome');
    const campoSenha = document.getElementById('senha');
    const campoTelefone = document.getElementById('telefone');
    const campoDataNascimento = document.getElementById('dataNascimento');
    const campoEmail = document.getElementById('email');
    
    // Elementos de erro
    const erroNome = document.getElementById('erroNome');
    const erroSenha = document.getElementById('erroSenha');
    const erroTelefone = document.getElementById('erroTelefone');
    const erroDataNascimento = document.getElementById('erroDataNascimento');
    const erroEmail = document.getElementById('erroEmail');
    
    // Array para armazenar os usuários cadastrados
    let usuariosCadastrados = [];
    
    // Carrega dados salvos do localStorage ao inicializar
    function carregarDadosSalvos() {
        console.log('=== CARREGANDO DADOS SALVOS ===');
        const dadosSalvos = localStorage.getItem('usuariosCadastrados');
        console.log('Dados brutos do localStorage:', dadosSalvos);
        
        if (dadosSalvos) {
            try {
                usuariosCadastrados = JSON.parse(dadosSalvos);
                console.log('Dados parseados:', usuariosCadastrados);
                console.log('Quantidade de usuários:', usuariosCadastrados.length);
                
                // Remove mensagem de lista vazia antes de carregar
                const listaVazia = document.querySelector('.lista-vazia');
                if (listaVazia) {
                    listaVazia.remove();
                    console.log('Mensagem de lista vazia removida');
                }
                
                usuariosCadastrados.forEach((usuario, index) => {
                    console.log(`Carregando usuário ${index + 1}:`, usuario);
                    criarElementoUsuario(usuario);
                });
                
                // Força atualização visual após carregar
                setTimeout(() => {
                    const todosCards = document.querySelectorAll('.usuario-card');
                    console.log(`Cards encontrados no DOM: ${todosCards.length}`);
                    todosCards.forEach((card, i) => {
                        console.log(`Card ${i + 1}:`, card);
                        // Força visibilidade
                        card.style.display = 'block';
                        card.style.opacity = '1';
                    });
                }, 100);
                
                console.log(`${usuariosCadastrados.length} usuários carregados do localStorage`);
            } catch (error) {
                console.error('Erro ao parsear dados do localStorage:', error);
                localStorage.removeItem('usuariosCadastrados');
            }
        } else {
            console.log('Nenhum dado encontrado no localStorage');
        }
        console.log('=== FIM CARREGAMENTO ===');
    }
    
    // Salva dados no localStorage
    function salvarDados() {
        localStorage.setItem('usuariosCadastrados', JSON.stringify(usuariosCadastrados));
        console.log('Dados salvos no localStorage');
    }
    
    // Event Listener para o envio do formulário
    form.addEventListener('submit', function(event) {
        // Previne o comportamento padrão (recarregar a página)
        event.preventDefault();
        
        console.log('Formulário enviado - preventDefault() aplicado!');
        
        // Limpa mensagens de erro anteriores
        limparErros();
        
        // Valida os campos
        const dadosValidos = validarFormulario();
        
        if (dadosValidos) {
            // Coleta os dados do formulário
            const dadosUsuario = {
                nome: campoNome.value.trim(),
                senha: campoSenha.value,
                telefone: campoTelefone.value.trim(),
                dataNascimento: campoDataNascimento.value,
                email: campoEmail.value.trim(),
                id: Date.now() // ID único baseado no timestamp
            };
            
            // Adiciona à lista de usuários
            usuariosCadastrados.push(dadosUsuario);
            
            // Salva no localStorage
            salvarDados();
            
            // Cria elemento HTML dinamicamente
            criarElementoUsuario(dadosUsuario);
            
            // Limpa o formulário
            form.reset();
            
            console.log('Usuário cadastrado com sucesso:', dadosUsuario);
            console.log('Total de usuários:', usuariosCadastrados.length);
            
            // Feedback visual
            mostrarMensagemSucesso();
        } else {
            console.log('Erro na validação - Formulário não enviado');
        }
    });
    
    // Função para validar o formulário
    function validarFormulario() {
        let valido = true;
        
        // Validação do nome
        if (campoNome.value.trim() === '') {
            mostrarErro(erroNome, 'O nome de usuário é obrigatório');
            console.log('Erro: Campo nome está vazio');
            valido = false;
        } else if (campoNome.value.trim().length < 3) {
            mostrarErro(erroNome, 'O nome deve ter pelo menos 3 caracteres');
            console.log('Erro: Nome muito curto');
            valido = false;
        }
        
        // Validação da senha
        if (campoSenha.value === '') {
            mostrarErro(erroSenha, 'A senha é obrigatória');
            console.log('Erro: Campo senha está vazio');
            valido = false;
        } else if (campoSenha.value.length < 6) {
            mostrarErro(erroSenha, 'A senha deve ter pelo menos 6 caracteres');
            console.log('Erro: Senha muito curta');
            valido = false;
        }
        
        // Validação do telefone
        if (campoTelefone.value.trim() === '') {
            mostrarErro(erroTelefone, 'O telefone é obrigatório');
            console.log('Erro: Campo telefone está vazio');
            valido = false;
        } else if (!validarTelefone(campoTelefone.value)) {
            mostrarErro(erroTelefone, 'Formato de telefone inválido');
            console.log('Erro: Formato de telefone inválido');
            valido = false;
        }
        
        // Validação da data de nascimento
        if (campoDataNascimento.value === '') {
            mostrarErro(erroDataNascimento, 'A data de nascimento é obrigatória');
            console.log('Erro: Campo data de nascimento está vazio');
            valido = false;
        } else if (!validarIdade(campoDataNascimento.value)) {
            mostrarErro(erroDataNascimento, 'Você deve ter pelo menos 18 anos');
            console.log('Erro: Idade menor que 18 anos');
            valido = false;
        }
        
        // Validação do email
        if (campoEmail.value.trim() === '') {
            mostrarErro(erroEmail, 'O e-mail é obrigatório');
            console.log('Erro: Campo e-mail está vazio');
            valido = false;
        } else if (!validarEmail(campoEmail.value)) {
            mostrarErro(erroEmail, 'Formato de e-mail inválido');
            console.log('Erro: Formato de e-mail inválido');
            valido = false;
        } else if (emailJaCadastrado(campoEmail.value)) {
            mostrarErro(erroEmail, 'Este e-mail já está cadastrado');
            console.log('Erro: E-mail já cadastrado');
            valido = false;
        }
        
        return valido;
    }
    
    // Função para validar formato de telefone
    function validarTelefone(telefone) {
        const regexTelefone = /^[\(\s\-\)\d]+$/;
        return regexTelefone.test(telefone) && telefone.replace(/\D/g, '').length >= 10;
    }
    
    // Função para validar idade mínima
    function validarIdade(dataNascimento) {
        const hoje = new Date();
        const nascimento = new Date(dataNascimento);
        const idade = hoje.getFullYear() - nascimento.getFullYear();
        const mesAtual = hoje.getMonth();
        const mesNascimento = nascimento.getMonth();
        
        if (mesAtual < mesNascimento || (mesAtual === mesNascimento && hoje.getDate() < nascimento.getDate())) {
            return (idade - 1) >= 18;
        }
        return idade >= 18;
    }
    
    // Função para validar formato de email
    function validarEmail(email) {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regexEmail.test(email);
    }
    
    // Função para verificar se email já está cadastrado
    function emailJaCadastrado(email) {
        return usuariosCadastrados.some(usuario => usuario.email.toLowerCase() === email.toLowerCase());
    }
    
    // Função para mostrar mensagem de erro
    function mostrarErro(elemento, mensagem) {
        elemento.textContent = mensagem;
        elemento.style.display = 'block';
    }
    
    // Função para limpar todas as mensagens de erro
    function limparErros() {
        const erros = document.querySelectorAll('.erro');
        erros.forEach(erro => {
            erro.textContent = '';
            erro.style.display = 'none';
        });
    }
    
    // Função para criar elemento HTML dinamicamente
    function criarElementoUsuario(usuario) {
        // Remove mensagem de lista vazia se existir
        const listaVazia = document.querySelector('.lista-vazia');
        if (listaVazia) {
            listaVazia.remove();
        }
        
        // Cria o elemento do card do usuário
        const usuarioCard = document.createElement('div');
        usuarioCard.className = 'usuario-card';
        usuarioCard.setAttribute('data-id', usuario.id);
        
        // Formata a data de nascimento
        const dataFormatada = formatarData(usuario.dataNascimento);
        
        // Cria o conteúdo HTML do card
        usuarioCard.innerHTML = `
            <h3>${usuario.nome}</h3>
            <div class="usuario-info">
                <div class="info-item">
                    <span class="info-label">📧 E-mail:</span>
                    <span class="info-valor">${usuario.email}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">📱 Telefone:</span>
                    <span class="info-valor">${usuario.telefone}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">🎂 Nascimento:</span>
                    <span class="info-valor">${dataFormatada}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">🔒 Senha:</span>
                    <span class="info-valor">${'*'.repeat(usuario.senha.length)}</span>
                </div>
            </div>
        `;
        
        // Adiciona o elemento à lista usando appendChild()
        listaDados.appendChild(usuarioCard);
        
        console.log('Elemento HTML criado e adicionado à lista');
    }
    
    // Função para formatar data
    function formatarData(data) {
        const dataObj = new Date(data + 'T00:00:00');
        return dataObj.toLocaleDateString('pt-BR');
    }
    
    // Função para mostrar mensagem de sucesso
    function mostrarMensagemSucesso() {
        // Cria elemento de sucesso temporário
        const mensagemSucesso = document.createElement('div');
        mensagemSucesso.textContent = '✅ Usuário cadastrado com sucesso!';
        mensagemSucesso.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            font-weight: bold;
            z-index: 1000;
            animation: slideIn 0.5s ease;
        `;
        
        document.body.appendChild(mensagemSucesso);
        
        // Remove após 3 segundos
        setTimeout(() => {
            mensagemSucesso.remove();
        }, 3000);
    }
    
    // Event Listener para o botão de limpar lista
    btnLimparLista.addEventListener('click', function() {
        // Limpa a lista usando innerHTML = ""
        listaDados.innerHTML = "";
        
        // Limpa o array de usuários
        usuariosCadastrados = [];
        
        // Remove do localStorage
        localStorage.removeItem('usuariosCadastrados');
        console.log('Dados removidos do localStorage');
        
        // Adiciona novamente a mensagem de lista vazia
        const mensagemVazia = document.createElement('p');
        mensagemVazia.className = 'lista-vazia';
        mensagemVazia.textContent = 'Nenhum usuário cadastrado ainda.';
        listaDados.appendChild(mensagemVazia);
        
        console.log('Lista de usuários limpa');
        
        // Feedback visual
        mostrarMensagemLimpeza();
    });
    
    // Função para mostrar mensagem de limpeza
    function mostrarMensagemLimpeza() {
        const mensagemLimpeza = document.createElement('div');
        mensagemLimpeza.textContent = '🗑️ Lista limpa com sucesso!';
        mensagemLimpeza.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            font-weight: bold;
            z-index: 1000;
            animation: slideIn 0.5s ease;
        `;
        
        document.body.appendChild(mensagemLimpeza);
        
        setTimeout(() => {
            mensagemLimpeza.remove();
        }, 3000);
    }
    
    // Máscara para telefone (adiciona formatação em tempo real)
    campoTelefone.addEventListener('input', function(e) {
        let valor = e.target.value.replace(/\D/g, '');
        
        if (valor.length <= 11) {
            valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
            valor = valor.replace(/(\d)(\d{4})$/, '$1-$2');
        }
        
        e.target.value = valor;
    });
    
    // Validação em tempo real para todos os campos
    const campos = [campoNome, campoSenha, campoTelefone, campoDataNascimento, campoEmail];
    
    campos.forEach(campo => {
        campo.addEventListener('blur', function() {
            if (this.value.trim() !== '') {
                validarCampoIndividual(this);
            }
        });
        
        campo.addEventListener('input', function() {
            // Limpa erro quando usuário começa a digitar
            const erroElemento = document.getElementById('erro' + this.id.charAt(0).toUpperCase() + this.id.slice(1));
            if (erroElemento) {
                erroElemento.textContent = '';
                erroElemento.style.display = 'none';
            }
        });
    });
    
    // Função para validar campo individual
    function validarCampoIndividual(campo) {
        const id = campo.id;
        const valor = campo.value.trim();
        const erroElemento = document.getElementById('erro' + id.charAt(0).toUpperCase() + id.slice(1));
        
        switch(id) {
            case 'nome':
                if (valor === '') {
                    mostrarErro(erroElemento, 'O nome é obrigatório');
                } else if (valor.length < 3) {
                    mostrarErro(erroElemento, 'Mínimo 3 caracteres');
                }
                break;
                
            case 'senha':
                if (valor === '') {
                    mostrarErro(erroElemento, 'A senha é obrigatória');
                } else if (valor.length < 6) {
                    mostrarErro(erroElemento, 'Mínimo 6 caracteres');
                }
                break;
                
            case 'telefone':
                if (valor === '') {
                    mostrarErro(erroElemento, 'O telefone é obrigatório');
                } else if (!validarTelefone(valor)) {
                    mostrarErro(erroElemento, 'Formato inválido');
                }
                break;
                
            case 'email':
                if (valor === '') {
                    mostrarErro(erroElemento, 'O e-mail é obrigatório');
                } else if (!validarEmail(valor)) {
                    mostrarErro(erroElemento, 'Formato inválido');
                } else if (emailJaCadastrado(valor)) {
                    mostrarErro(erroElemento, 'E-mail já cadastrado');
                }
                break;
        }
    }
    
    // Carrega dados salvos ao inicializar
    carregarDadosSalvos();
    
    console.log('Sistema de eventos DOM inicializado com sucesso!');
});