const selectedCat = JSON.parse(
  localStorage.getItem("selectedCat")
);

function renderProfile() {
  const profileImage = document.getElementById("profileImage");
  profileImage.src = selectedCat.foto || "gato-padrao.jpg";
  
  document.getElementById("profileName").textContent = 
    selectedCat.nome;
  document.getElementById("profileAge").textContent = 
    "Idade: " + selectedCat.idade + " anos";
  document.getElementById("profileWeight").textContent = 
    "Peso: " + selectedCat.peso + " kg";
  document.getElementById("profileSex").textContent = 
    "Sexo: " + (selectedCat.sexo || "Não informado");
  document.getElementById("profileBreed").textContent = 
    "Raça: " + (selectedCat.raca || "Não informada");
  document.getElementById("profileBirth").textContent = 
    "Nascimento: " + (selectedCat.nascimento || "Não informado");
}

if (selectedCat) {
 renderProfile();
  
} else {
  document.getElementById("catProfile").textContent = 
    "Nenhum gato foi selecionado.";
} 

const editProfileButton = document.getElementById("editProfile");
const editProfileForm = document.getElementById("editProfileForm");
const cancelEdit = document.getElementById("cancelEdit");
const photoInput = document.getElementById("photoInput");
const changePhotoButton = document.getElementById("changePhoto");

changePhotoButton.addEventListener("click", function() {
  photoInput.click();
});

photoInput.addEventListener("change", function() {
  const file = photoInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function() {
    const index = Number(
      localStorage.getItem("selectedCatIndex")
    );
    const cats = JSON.parse(
      localStorage.getItem("cats")
    ) || [];
    if (!cats[index]) return;
    cats[index].foto = reader.result;
    localStorage.setItem("cats", JSON.stringify(cats));
    selectedCat.foto = reader.result;
    document.getElementById("profileImage").src = reader.result;
  };
  reader.readAsDataURL(file);
});

if (!selectedCat) {
  editProfileButton.hidden = true;
}

cancelEdit.addEventListener("click", function() {
  editProfileForm.reset();
  editProfileForm.hidden = true;
});

editProfileButton.addEventListener("click", function() {
  if (!selectedCat) return;
  editProfileForm.hidden = false;
  document.getElementById("editSex").value = 
    selectedCat.sexo || "";
  document.getElementById("editBreed").value = 
    selectedCat.raca || "";
  document.getElementById("editBirth").value = 
    selectedCat.nascimento || "";
});

editProfileForm.addEventListener("submit", function(event) {
  
  event.preventDefault();
  
  const index = Number(
      localStorage.getItem("selectedCatIndex")
  );
  
  const cats = JSON.parse(localStorage.getItem("cats")) || [];
  
  cats[index].sexo = document.getElementById("editSex").value;
  
  cats[index].raca = document.getElementById("editBreed").value;
  
  cats[index].nascimento = document.getElementById("editBirth").value;
  
  localStorage.setItem("cats", JSON.stringify(cats));
  
  localStorage.setItem("selectedCat", JSON.stringify(cats[index]));

  selectedCat.sexo = cats[index].sexo;
  selectedCat.raca = cats[index].raca;
  selectedCat.nascimento = cats[index].nascimento;

  editProfileForm.hidden = true;
  
  renderProfile();
})
