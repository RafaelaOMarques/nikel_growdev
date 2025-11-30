const modalCreateAccount = new bootstrap.Modal(
    document.getElementById("register-modal")
);

let linkConta = document.getElementById('link-conta').addEventListener("click", function() {
    alert("Clique na opção criar conta.")
})

let logged =  sessionStorage.getItem("logged");
const session = localStorage.getItem("session");

checkLogged();

// CRIAR CONTA

document.getElementById("create-form").addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("email-create-input").value.trim();
    const password = document.getElementById("password-create-input").value;

    if(email.length < 7){
        alert("Insira email válido"); //a@a.com
        return;
    }
    if(password.length < 4){
        alert("A Senha precisa ter no mínimo 4 dígitos");
        return;
    }
    saveAccount({
        "email": email,
        "password": password,
        "transactions": []
    })

    modalCreateAccount.hide();
    alert("Conta criada com sucesso.")

})


// LOGAR NO SISTEMA

document.getElementById("login-form").addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("email-input").value;
    const password = document.getElementById("password-input").value;
    const checkSession = document.getElementById("session-check").checked;

    //Pre requisito: ter sido criada a conta para armazenar no localStorage
    const account = getAccount(email);
    if(!account){
        alert("Verifica o usuário ou a senha.");
        return;
    }

    if(account){
        if(account.password !== password){
            alert("Opss! Verifica o usuário ou a senha.");
            return;
        }

        saveSession(email, checkSession );
        window.location.href = "home.html";

    }

});

function saveAccount(data) {
    localStorage.setItem(data.email, JSON.stringify(data));
}

function getAccount(key){
    const account = localStorage.getItem(key);
    if(account){
        return JSON.parse(account);
    }
    return "";
}

function saveSession(data, saveSession){
    if(saveSession) {
        localStorage.setItem("session", data);
    }
    sessionStorage.setItem("logged", data);
}

function checkLogged(){
    if(session){
        sessionStorage.setItem("logged", session);
        logged = session;
    }

    if(logged){
        saveSession(logged, session);
        window.location.href = "home.html";
    }
}