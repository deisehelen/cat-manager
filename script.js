const addCatButton = document.getElementById("addCat");
const catList = document.getElementById("catList");
const catForm = document.getElementById("catForm");
const catCount = document.getElementById("catCount");
const cancelCat = document.getElementById("cancelCat");

const catName = document.getElementById("catName");
const catAge = document.getElementById("catAge");
const catWeight = document.getElementById("catWeight");
const catSex = document.getElementById("catSex");
const catBreed = document.getElementById("catBreed");
const catBirth = document.getElementById("catBirth");
const catPhoto = document.getElementById("catPhoto");
const catObservations = document.getElementById("catObservations");
const formTitle = document.getElementById("formTitle");

const DEFAULT_CAT_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg"
      width="400" height="300" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#eeeaf7"/>
      <text x="200" y="155" text-anchor="middle"
        font-size="75">🐱</text>
      <text x="200" y="220" text-anchor="middle"
        font-family="Arial" font-size="18" fill="#7055c7">
        Cat Manager
      </text>
    </svg>
  `);

let cats = JSON.parse(localStorage.getItem("cats")) || [];
let editingCatIndex = null;

function saveCats() {
  localStorage.setItem("cats", JSON.stringify(cats));
}

function getAgeText(age) {
  if (!age) return "Idade não informada";

  const value = String(age).trim();

  if (/^\d+([,.]\d+)?$/.test(value)) {
    return "Idade: " + value + " anos";
  }

  return "Idade: " + value;
}

function renderCats() {
  catList.innerHTML = "";

  catCount.textContent =
    cats.length +
    (cats.length === 1
      ? " gato cadastrado"
      : " gatos cadastrados");

  if (cats.length === 0) {
    const emptyMessage = document.createElement("div");
    emptyMessage.className = "empty-message";

    const message = document.createElement("p");
    message.textContent =
      "Ainda não há gatinhos cadastrados. Que tal adicionar o primeiro? 🐱";

    emptyMessage.appendChild(message);
    catList.appendChild(emptyMessage);
    return;
  }

  cats.forEach(function(cat, index) {

    const catCard = document.createElement("article");
    catCard.className = "cat-card";

    const photo = document.createElement("img");
    photo.className = "cat-card-photo";
    photo.src = cat.foto || DEFAULT_CAT_IMAGE;
    photo.alt = "Foto de " + cat.nome;
    photo.onerror = function() {
      this.onerror = null;
      this.src = DEFAULT_CAT_IMAGE;
    };

    const content = document.createElement("div");
    content.className = "cat-card-content";

    const title = document.createElement("h3");
    title.textContent = cat.nome;

    const age = document.createElement("p");
    age.className = "cat-card-info";
    age.textContent = getAgeText(cat.idade);

    const sex = document.createElement("p");
    sex.className = "cat-card-info";
    sex.textContent = "Sexo: " + (cat.sexo || "Não informado");

    const breed = document.createElement("p");
    breed.className = "cat-card-info";
    breed.textContent = "Raça: " + (cat.raca || "Não informada");

    const weight = document.createElement("p");
    weight.className = "cat-card-info";
    weight.textContent = "Peso: " + cat.peso + " kg";

    const observations = document.createElement("div");
    observations.className = "cat-observations";

    const observationsTitle = document.createElement("strong");
    observationsTitle.textContent = "Observações";

    const observationsText = document.createElement("p");
    observationsText.textContent =
      cat.observacoes || "Nenhuma observação cadastrada.";

    observations.appendChild(observationsTitle);
    observations.appendChild(observationsText);

    const actions = document.createElement("div");
    actions.className = "cat-card-actions";

    const profileButton = document.createElement("button");
    profileButton.textContent = "Ver perfil";

    profileButton.addEventListener("click", function() {
      localStorage.setItem("selectedCat", JSON.stringify(cat));
      localStorage.setItem("selectedCatIndex", index);
      window.location.href = "perfil.html";
    });

    const editButton = document.createElement("button");
    editButton.textContent = "Editar";
    editButton.className = "edit-button";

    editButton.addEventListener("click", function() {
      editingCatIndex = index;

      catName.value = cat.nome || "";
      catAge.value = cat.idade || "";
      catWeight.value = cat.peso || "";
      catSex.value = cat.sexo || "";
      catBreed.value = cat.raca || "";
      catBirth.value = cat.nascimento || "";
      catObservations.value = cat.observacoes || "";

      catPhoto.value = "";

      formTitle.textContent = "Editar " + cat.nome;
      catForm.hidden = false;

      catForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Excluir";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", function() {
      const confirmar = confirm(
        "Deseja realmente excluir " + cat.nome + "?"
      );

      if (confirmar) {
        cats.splice(index, 1);
        saveCats();

        localStorage.removeItem("selectedCat");
        localStorage.removeItem("selectedCatIndex");

        renderCats();
      }
    });

    actions.appendChild(profileButton);
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    content.appendChild(title);
    content.appendChild(age);
    content.appendChild(sex);
    content.appendChild(breed);
    content.appendChild(weight);
    content.appendChild(observations);
    content.appendChild(actions);

    catCard.appendChild(photo);
    catCard.appendChild(content);

    catList.appendChild(catCard);
  });
}

function resetCatForm() {
  catForm.reset();
  editingCatIndex = null;
  formTitle.textContent = "Cadastrar gatinho";
  catForm.hidden = true;
}

function readPhoto(file) {
  return new Promise(function(resolve, reject) {
    if (!file) {
      resolve(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      reject(new Error("Selecione um arquivo de imagem."));
      return;
    }

    const reader = new FileReader();

    reader.onload = function() {
      resolve(reader.result);
    };

    reader.onerror = function() {
      reject(new Error("Não foi possível carregar a foto."));
    };

    reader.readAsDataURL(file);
  });
}

addCatButton.addEventListener("click", function() {
  resetCatForm();
  catForm.hidden = false;

  catForm.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

cancelCat.addEventListener("click", resetCatForm);

catForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const nome = catName.value.trim();
  const idade = catAge.value.trim();
  const peso = catWeight.value;

  if (!nome || !idade || !peso) {
    alert("Preencha os campos obrigatórios.");
    return;
  }

  try {
    const newPhoto = await readPhoto(catPhoto.files[0]);

    const catData = {
      nome: nome,
      idade: idade,
      peso: peso,
      sexo: catSex.value,
      raca: catBreed.value.trim(),
      nascimento: catBirth.value,
      observacoes: catObservations.value.trim()
    };

    if (editingCatIndex !== null) {

      const existingCat = cats[editingCatIndex];

      if (!existingCat) {
        alert("Não foi possível localizar esse gato.");
        return;
      }

      catData.foto = newPhoto || existingCat.foto || "";

      cats[editingCatIndex] = {
        ...existingCat,
        ...catData
      };

    } else {

      catData.foto = newPhoto || "";
      cats.push(catData);

    }

    saveCats();
    renderCats();
    resetCatForm();

  } catch (error) {
    alert(error.message || "Não foi possível salvar os dados.");
  }
});

renderCats();
