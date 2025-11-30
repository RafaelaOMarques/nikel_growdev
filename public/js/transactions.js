const myModal = new bootstrap.Modal(
    document.getElementById("transaction-modal")
);
let logged = sessionStorage.getItem("logged");
let session = localStorage.getItem("session");
let data = {
    transactions : []
}

const transactionList = document.getElementById("transactions-list");

document.getElementById("btn-logout").addEventListener("click", logout);

checkLogged();

function checkLogged(){
    if(session){
        sessionStorage.setItem("logged", session);
        logged = session;
    }

    if(!logged){
        window.location.href = "index.html";
        return;
    }

    const dataUser = localStorage.getItem(logged);
    if(dataUser){
        data = JSON.parse(dataUser);

         if (!Array.isArray(data.transactions)) {
            data.transactions = [];
        }
    }

    getTransactions();
}

function logout(){
    sessionStorage.removeItem("logged");
    localStorage.removeItem("session");

    window.location.href = "index.html";
}

document.getElementById("transaction-form").addEventListener("submit", function(e){
    e.preventDefault();
    const value = parseFloat(document.getElementById("value-input").value);
    const description = document.getElementById("description-input").value;
    const date = document.getElementById("date-input").value;
    const type = document.querySelector('input[name="type-input"]:checked').value;

    data.transactions.unshift({
        value: value,
        type: type,
        description: description,
        date: date,
    });

    saveData(data);
    e.target.reset();
    myModal.hide();
    getTransactions();
})

function saveData(data){
    localStorage.setItem(logged, JSON.stringify(data));
}

function getTransactions(){
    const transactions = data.transactions;
    let transactionsHtml = ``;

    if(transactions.length){
        transactions.forEach((item) => {
            let type = "Entrada";
            if(item.type === "2"){
                type = "Saída";
            }
            transactionsHtml += `
                <tr>
                    <th scope="row">${item.date}</th>
                    <td>R$ ${item.value.toFixed(2)}</td>
                    <td>${type}</td>
                    <td>${item.description}</td>
                </tr>
                    
            `
        })
    }
    transactionList.innerHTML = transactionsHtml;
}