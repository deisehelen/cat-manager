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

let selectedCatIndex = Number(
  localStorage.getItem("selectedCatIndex")
);

let selectedCat = cats[selectedCatIndex];

const profileImage = document.getElementById("profileImage");
const profileName = document.getElementById("profileName");
const editProfileButton = document.getElementById("editProfile");
const editProfileForm = document.getElementById("editProfileForm");
const cancelEdit = document.getElementById("cancelEdit");
const photoInput = document.getElementById("photoInput");
const changePhotoButton = document.getElementById("changePhoto");

function saveCats() {
  localStorage.setItem("cats", JSON.stringify(cats));

  localStorage.setItem(
    "selectedCat",
    JSON.stringify(selectedCat)
  );
}

function getAgeText(age) {
  if (!age) return "Não informada";

  const value = String(age).trim();

  if (/^\d+([,.]\d+)?$/.test(value)) {
    return value + " anos";
  }

  return value;
}

function formatBirth(date) {
  if (!date) return "Não informada";

  const parts = date.split("-");

  if (parts.length === 3) {
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  return date;
}

function renderProfile() {
  if (!selectedCat) return;

  profileImage.src = selectedCat.foto || DEFAULT_CAT_IMAGE;

  profileImage.onerror = function() {
    this.onerror = null;
    this.src = DEFAULT_CAT_IMAGE;
  };

  profileName.textContent = selectedCat.nome || "Gatinho";

  document.getElementById("profileAge").textContent =
    "Idade: " + getAgeText(selectedCat.idade);

  document.getElementById("profileWeight").textContent =
    "Peso: " + (selectedCat.peso || "Não informado") + " kg";

  document.getElementById("profileSex").textContent =
    "Sexo: " + (selectedCat.sexo || "Não informado");

  document.getElementById("profileBreed").textContent =
    "Raça: " + (selectedCat.raca || "Não informada");

  document.getElementById("profileBirth").textContent =
    "Nascimento: " + formatBirth(selectedCat.nascimento);

  document.getElementById("profileObservationText").textContent =
    selectedCat.observacoes || "Nenhuma observação cadastrada.";
}

function updateSelectedCat(updatedData) {
  cats[selectedCatIndex] = {
    ...cats[selectedCatIndex],
    ...updatedData
  };

  selectedCat = cats[selectedCatIndex];

  saveCats();
  renderProfile();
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

if (!selectedCat) {

  document.getElementById("catProfile").innerHTML =
    "<p>Nenhum gato foi selecionado. Volte ao painel e escolha um perfil.</p>";

} else {

  renderProfile();

  changePhotoButton.addEventListener("click", function() {
    photoInput.click();
  });

  photoInput.addEventListener("change", async function() {
    const file = photoInput.files[0];

    if (!file) return;

    try {
      const photo = await readPhoto(file);

      if (photo) {
        updateSelectedCat({
          foto: photo
        });
      }

      photoInput.value = "";

    } catch (error) {
      alert(error.message);
    }
  });

  editProfileButton.addEventListener("click", function() {

    editProfileForm.hidden = false;

    document.getElementById("editName").value =
      selectedCat.nome || "";

    document.getElementById("editAge").value =
      selectedCat.idade || "";

    document.getElementById("editWeight").value =
      selectedCat.peso || "";

    document.getElementById("editSex").value =
      selectedCat.sexo || "";

    document.getElementById("editBreed").value =
      selectedCat.raca || "";

    document.getElementById("editBirth").value =
      selectedCat.nascimento || "";

    document.getElementById("editObservations").value =
      selectedCat.observacoes || "";

    editProfileForm.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  cancelEdit.addEventListener("click", function() {
    editProfileForm.reset();
    editProfileForm.hidden = true;
  });

  editProfileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const updatedData = {
      nome: document.getElementById("editName").value.trim(),
      idade: document.getElementById("editAge").value.trim(),
      peso: document.getElementById("editWeight").value,
      sexo: document.getElementById("editSex").value,
      raca: document.getElementById("editBreed").value.trim(),
      nascimento: document.getElementById("editBirth").value,
      observacoes: document.getElementById("editObservations").value.trim()
    };

    if (!updatedData.nome || !updatedData.idade || !updatedData.peso) {
      alert("Preencha os campos obrigatórios.");
      return;
    }

    updateSelectedCat(updatedData);

    editProfileForm.reset();
    editProfileForm.hidden = true;

    alert("Informações atualizadas com sucesso!");
  });

}
