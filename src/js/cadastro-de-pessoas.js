const bichinhos = JSON.parse(localStorage.getItem("bichinhos")) || []

function cadastrarbichinhos(){
    let nomeLido = document.getElementById('inputNome').value
    let idadeLida = Number(document.getElementById('inputidade').value)

    const bichos = {
        nome: nomeLido,
        altura: idadeLida
    }
    bichinhos.push(bichos)

    console.log(bichos);

    localStorage.setItem("bichinhos", JSON.stringify(bichos))
    
    limparForm()
    alert("cadastrado com sucesso!")

    cadastrarbichinhos()
    
}

function limparForm(){
    document.getElementById('inputNome').value = ''
    document.getElementById('inputidade').value = ''

    document.getElementById('inputNome').focus()
}

function mostrarTodosbichinhos(){
    document.getElementById('listabichinho').innerHTML = '' 
    for(let i=0; i<bichinhos.length ; i++){

        document.getElementById('listabichinhos').innerHTML += `
            <div class='card'>
                <h3>${bichinhos[i].nome} </h3>
                <p>Altura: ${bichinhos[i].altura}</p>
            </div>
        `
        
    }
}

function lancarMeteoro(){
    bichinhos.length = 0
    mostrarTodosbichinhos()
}

function navegarParaDois(){

    let nome = prompt("User:")
    let senha = prompt("Senha: ")

    if(nome == "admin" && senha == "admin"){
        window.location.href = 'dois.html'
    }else{
        alert("Você está tentando invadir, a polícia tá chegando!!")
    }

}