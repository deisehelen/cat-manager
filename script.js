const addCatButton = document.getElementById("addCat");
const catList = document.getElementById("catList");
const catForm = document.getElementById("catForm");
const catCount = document.getElementById("catCount");
const cancelCat = document.getElementById("cancelCat");

let cats = JSON.parse(localStorage.getItem("cats")) || [];
let editingCat = null;

function renderCats() {
    catList.innerHTML = "";

    if (catCount) {
        catCount.textContent = cats.length +
            (cats.length === 1
                ? " gato cadastrado"
                : " gatos cadastrados");
    }

    if (cats.length === 0) {
        catList.innerHTML =
            "<p>Seus próximos cadastros aparecerão aqui.</p>";
    }

    cats.forEach(function(cat, index) {

        const catCard = document.createElement("div");
        catCard.classList.add("cat-card");

        const titulo = document.createElement("h3");
        titulo.textContent = cat.nome;

        const textoIdade = document.createElement("p");
        textoIdade.textContent = "Idade: " + cat.idade + " anos";

        const textoPeso = document.createElement("p");
        textoPeso.textContent = "Peso: " + cat.peso + " kg";

        catCard.appendChild(titulo);
        catCard.appendChild(textoIdade);
        catCard.appendChild(textoPeso);

        const editButton = document.createElement("button");

        editButton.textContent = "Editar";

        editButton.addEventListener("click", function() {
            editingCat = cat;

            document.getElementById("catName").value = cat.nome;
            document.getElementById("catAge").value = cat.idade;
            document.getElementById("catWeight").value = cat.peso;

            catForm.hidden = false;
        });

        catCard.appendChild(editButton);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Excluir";

        deleteButton.addEventListener("click", function() {
            const confirmar = confirm(
                "Deseja excluir " + cat.nome + "?"
            );

            if (confirmar) {
                cats = cats.filter(function(item) {
                    return item !== cat;
                });

                localStorage.setItem("cats", JSON.stringify(cats));

                renderCats();
            }
        });

        catCard.appendChild(deleteButton);

        const profileButton = document.createElement("button");

        profileButton.textContent = "Ver perfil";

        profileButton.addEventListener("click", function() {
            localStorage.setItem("selectedCat", JSON.stringify(cat));
            localStorage.setItem("selectedCatIndex", index);
            window.location.href = "perfil.html";
        });

        catCard.appendChild(profileButton);

        catList.appendChild(catCard);
    });
}

addCatButton.addEventListener("click", function() {
    editingCat = null;
    catForm.reset();
    catForm.hidden = false;
});

cancelCat.addEventListener("click", function() {
    catForm.reset();
    catForm.hidden = true;
    editingCat = null;
});

catForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("catName").value.trim();
    const idade = document.getElementById("catAge").value.trim();
    const peso = document.getElementById("catWeight").value;

    if (editingCat !== null) {

        editingCat.nome = nome;
        editingCat.idade = idade;
        editingCat.peso = peso;

        editingCat = null;

    } else {

        cats.push({
            nome: nome,
            idade: idade,
            peso: peso
        });
    }

    localStorage.setItem("cats", JSON.stringify(cats));

    renderCats();

    catForm.reset();
    catForm.hidden = true;
});

renderCats();
