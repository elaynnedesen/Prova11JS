# 📋 Sistema de Cadastro com Eventos DOM

Uma aplicação web completa que demonstra o uso de **Eventos DOM**, **preventDefault()** e **manipulação dinâmica de elementos** para gerenciar um formulário de cadastro sem recarregar a página.

## 🎯 Objetivos do Projeto

Este projeto foi desenvolvido para demonstrar:

- ✅ **Eventos DOM** com `addEventListener()`
- ✅ **preventDefault()** para impedir o comportamento padrão
- ✅ **Validação de formulários** em tempo real
- ✅ **Criação dinâmica de elementos** com `createElement()` e `appendChild()`
- ✅ **Manipulação do DOM** com `innerHTML`
- ✅ **Experiência do usuário** responsiva e interativa

## 🚀 Funcionalidades

### 📝 Formulário de Cadastro
- **Nome de usuário** (mínimo 3 caracteres)
- **Senha** (mínimo 6 caracteres)
- **Telefone** (com máscara automática)
- **Data de nascimento** (validação de idade mínima 18 anos)
- **E-mail** (validação de formato e duplicatas)

### ⚡ Validações Implementadas
- ✅ Campos obrigatórios
- ✅ Validação em tempo real
- ✅ Verificação de duplicatas de e-mail
- ✅ Validação de idade mínima
- ✅ Formato de telefone e e-mail
- ✅ Mensagens de erro específicas

### 🎨 Funcionalidades Dinâmicas
- ✅ **preventDefault()** no envio do formulário
- ✅ Criação dinâmica de cards de usuário
- ✅ Botão "Limpar Lista" que remove todos os elementos
- ✅ Feedback visual com animações
- ✅ Contagem automática de usuários cadastrados

## 📁 Estrutura dos Arquivos

```
📂 PROVA JS AULA 11/
├── 📄 index.html      # Estrutura HTML principal
├── 🎨 styles.css      # Estilos e design responsivo
├── ⚙️ script.js       # Lógica JavaScript com eventos DOM
└── 📖 README.md       # Documentação do projeto
```

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Design moderno e responsivo
- **JavaScript ES6+** - Eventos DOM e manipulação dinâmica

## 🎮 Como Usar

1. **Abra o arquivo** `index.html` em qualquer navegador moderno
2. **Preencha o formulário** com dados válidos
3. **Clique em "Cadastrar"** para adicionar à lista
4. **Observe** que a página não recarrega (preventDefault funcionando!)
5. **Use "Limpar Lista"** para remover todos os usuários cadastrados

## 🔧 Principais Conceitos Demonstrados

### 1. **Event Listeners**
```javascript
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede recarregamento
    // Lógica de validação e cadastro
});
```

### 2. **preventDefault()**
```javascript
event.preventDefault();
console.log('Página não foi recarregada!');
```

### 3. **Validação de Campos**
```javascript
function validarFormulario() {
    let valido = true;
    
    if (campoNome.value.trim() === '') {
        mostrarErro(erroNome, 'Nome obrigatório');
        valido = false;
    }
    
    return valido;
}
```

### 4. **Criação Dinâmica de Elementos**
```javascript
const usuarioCard = document.createElement('div');
usuarioCard.className = 'usuario-card';
usuarioCard.innerHTML = `<h3>${usuario.nome}</h3>`;
listaDados.appendChild(usuarioCard);
```

### 5. **Limpeza com innerHTML**
```javascript
btnLimparLista.addEventListener('click', function() {
    listaDados.innerHTML = ""; // Limpa todos os elementos
});
```

## 🎨 Design e UX

- **Design moderno** com gradientes e sombras
- **Responsivo** para desktop, tablet e mobile
- **Animações suaves** nas interações
- **Feedback visual** para sucesso e erro
- **Validação em tempo real** conforme o usuário digita

## 📊 Logs no Console

O projeto inclui logs detalhados no console do navegador:

- ✅ Confirmação de `preventDefault()`
- ✅ Dados dos usuários cadastrados
- ✅ Erros de validação específicos
- ✅ Contagem total de usuários
- ✅ Status das operações

## 🔍 Testando as Funcionalidades

### Teste o preventDefault():
1. Abra as **Ferramentas do Desenvolvedor** (F12)
2. Vá para a aba **Console**
3. Preencha e envie o formulário
4. Observe a mensagem: *"preventDefault() aplicado!"*
5. Note que a página **não recarregou**

### Teste as Validações:
- Deixe campos vazios
- Digite um e-mail inválido
- Use uma data que resulte em menor de 18 anos
- Tente cadastrar o mesmo e-mail duas vezes

### Teste a Manipulação Dinâmica:
- Cadastre vários usuários
- Observe os cards sendo criados automaticamente
- Use o botão "Limpar Lista"
- Veja todos os elementos sendo removidos

## 📱 Responsividade

O design se adapta automaticamente a:
- **Desktop** (1200px+): Layout em duas colunas
- **Tablet** (768px-1199px): Layout em coluna única
- **Mobile** (até 767px): Interface otimizada para toque

## 🎯 Requisitos Atendidos

- ✅ **a)** Formulário com todos os campos solicitados
- ✅ **b)** `addEventListener()` para evento `submit`
- ✅ **c)** `preventDefault()` implementado corretamente
- ✅ **d)** Validação completa com mensagens de erro no console
- ✅ **e)** `createElement()` e `appendChild()` para criar elementos dinamicamente
- ✅ **f)** Botão "Limpar Lista" com `innerHTML = ""`

## 🚀 Extras Implementados

- **Validação em tempo real** conforme digitação
- **Máscara automática** para telefone
- **Verificação de duplicatas** de e-mail
- **Animações e transições** suaves
- **Feedback visual** com notificações
- **Design responsivo** moderno
- **Logs detalhados** no console
- **Contagem automática** de usuários

---

**Desenvolvido com ❤️ usando HTML5, CSS3 e JavaScript puro!**