const selectedCat = JSON.parse(
  localStorage.getItem("selectedCat")
);

function renderProfile() {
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
  
} else {
  document.getElementById("catProfile").textContent = 
    "Nenhum gato foi selecionado.";
  editProfileButton.hidden = true;
} 

const editProfileButton = document.getElementById("editProfile");
const editProfileForm = document.getElementById("editProfileForm");
const cancelEdit = document.getElementById("cancelEdit");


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
