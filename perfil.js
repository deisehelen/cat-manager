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

  const vaccineForm = document.getElementById("vaccineForm");
  const vaccineList = document.getElementById("vaccineList");

  function renderVaccines() {

    vaccineList.innerHTML = "<h4>Vacinas cadastradas</h4>";

    const vaccines = selectedCat.vacinas || [];

    if (vaccines.length === 0) {
      vaccineList.innerHTML +=
        '<p id="emptyVaccines">Nenhuma vacina cadastrada.</p>';
      return;
    }

    vaccines.forEach(function(vaccine, index) {

      const card = document.createElement("div");
      card.className = "vaccine-card";

      const name = document.createElement("h4");
      name.textContent = vaccine.nome;

      const date = document.createElement("p");
      date.textContent =
        "Aplicação: " + formatBirth(vaccine.data);

      const nextDate = document.createElement("p");
      nextDate.textContent =
        "Próxima dose: " +
        (vaccine.proximaDose
          ? formatBirth(vaccine.proximaDose)
          : "Não informada");

      const notes = document.createElement("p");
      notes.textContent =
        "Observações: " + (vaccine.observacoes || "Nenhuma");

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.textContent = "Excluir vacina";

      deleteButton.addEventListener("click", function() {

        const confirmDelete = confirm(
          "Deseja realmente excluir esta vacina?"
        );

        if (!confirmDelete) return;

        const updatedVaccines = [...(selectedCat.vacinas || [])];

        updatedVaccines.splice(index, 1);

        updateSelectedCat({
          vacinas: updatedVaccines
        });

        renderVaccines();

      });

      card.appendChild(name);
      card.appendChild(date);
      card.appendChild(nextDate);
      card.appendChild(notes);
      card.appendChild(deleteButton);

      vaccineList.appendChild(card);

    });

  }

  vaccineForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newVaccine = {
      nome: document.getElementById("vaccineName").value.trim(),
      data: document.getElementById("vaccineDate").value,
      proximaDose: document.getElementById("vaccineNextDate").value,
      observacoes: document.getElementById("vaccineNotes").value.trim()
    };

    const updatedVaccines = [
      ...(selectedCat.vacinas || []),
      newVaccine
    ];

    updateSelectedCat({
      vacinas: updatedVaccines
    });

    vaccineForm.reset();

    renderVaccines();

    alert("Vacina cadastrada com sucesso!");

  });

  renderVaccines();

  const medicineForm = document.getElementById("medicineForm");
  const medicineList = document.getElementById("medicineList");

  function renderMedicines() {
    medicineList.innerHTML = "<h4>Medicamentos cadastrados</h4>";

    const medicines = selectedCat.medicamentos || [];

    if (medicines.length === 0) {
      medicineList.innerHTML +=
        "<p>Nenhum medicamento cadastrado.</p>";
      return;
    }

    medicines.forEach(function(medicine, index) {
      const card = document.createElement("div");
      card.className = "medicine-card";

      const name = document.createElement("h4");
      name.textContent = medicine.nome;

      const dosage = document.createElement("p");
      dosage.textContent = "Dosagem: " + medicine.dosagem;

      const frequency = document.createElement("p");
      frequency.textContent = "Frequência: " + medicine.frequencia;

      const start = document.createElement("p");
      start.textContent =
        "Início: " + formatBirth(medicine.inicio);

      const end = document.createElement("p");
      end.textContent =
        "Término: " +
        (medicine.termino
          ? formatBirth(medicine.termino)
          : "Não informado");

      const notes = document.createElement("p");
      notes.textContent =
        "Observações: " + (medicine.observacoes || "Nenhuma");

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.textContent = "Excluir medicamento";

      deleteButton.addEventListener("click", function() {
        const confirmDelete = confirm(
          "Deseja realmente excluir este medicamento?"
        );

        if (!confirmDelete) return;

        const updatedMedicines = [
          ...(selectedCat.medicamentos || [])
        ];

        updatedMedicines.splice(index, 1);

        updateSelectedCat({
          medicamentos: updatedMedicines
        });

        renderMedicines();
      });

      card.appendChild(name);
      card.appendChild(dosage);
      card.appendChild(frequency);
      card.appendChild(start);
      card.appendChild(end);
      card.appendChild(notes);
      card.appendChild(deleteButton);

      medicineList.appendChild(card);
    });
  }

  medicineForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newMedicine = {
      nome: document.getElementById("medicineName").value.trim(),
      dosagem: document.getElementById("medicineDosage").value.trim(),
      frequencia: document.getElementById("medicineFrequency").value.trim(),
      inicio: document.getElementById("medicineStart").value,
      termino: document.getElementById("medicineEnd").value,
      observacoes: document.getElementById("medicineNotes").value.trim()
    };

    const updatedMedicines = [
      ...(selectedCat.medicamentos || []),
      newMedicine
    ];

    updateSelectedCat({
      medicamentos: updatedMedicines
    });

    medicineForm.reset();
    renderMedicines();

    alert("Medicamento cadastrado com sucesso!");
  });

  renderMedicines();

  const routineForm = document.getElementById("routineForm");
  const routineList = document.getElementById("routineList");

  function renderRoutine() {
    routineList.innerHTML = "<h4>Rotina cadastrada</h4>";

    const routine = selectedCat.rotina;

    if (!routine) {
      routineList.innerHTML += "<p>Nenhuma rotina cadastrada.</p>";
      return;
    }

    const fields = [
      ["Alimentação", routine.alimentacao],
      ["Quantidade", routine.quantidade],
      ["Horários", routine.horarios],
      ["Higiene", routine.higiene],
      ["Atividades", routine.atividades],
      ["Observações", routine.observacoes]
    ];

    const card = document.createElement("div");
    card.className = "routine-card";

    fields.forEach(function(field) {
      const paragraph = document.createElement("p");
      paragraph.textContent =
        field[0] + ": " + (field[1] || "Não informado");
      card.appendChild(paragraph);
    });

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Editar rotina";

    editButton.addEventListener("click", function() {
      document.getElementById("routineFood").value =
        routine.alimentacao || "";
      document.getElementById("routineAmount").value =
        routine.quantidade || "";
      document.getElementById("routineTimes").value =
        routine.horarios || "";
      document.getElementById("routineHygiene").value =
        routine.higiene || "";
      document.getElementById("routineActivities").value =
        routine.atividades || "";
      document.getElementById("routineNotes").value =
        routine.observacoes || "";

      routineForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    card.appendChild(editButton);
    routineList.appendChild(card);
  }

  routineForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newRoutine = {
      alimentacao: document.getElementById("routineFood").value.trim(),
      quantidade: document.getElementById("routineAmount").value.trim(),
      horarios: document.getElementById("routineTimes").value.trim(),
      higiene: document.getElementById("routineHygiene").value.trim(),
      atividades: document.getElementById("routineActivities").value.trim(),
      observacoes: document.getElementById("routineNotes").value.trim()
    };

    updateSelectedCat({
      rotina: newRoutine
    });

    renderRoutine();

    alert("Rotina salva com sucesso!");
  });

  renderRoutine();

  const behaviorForm = document.getElementById("behaviorForm");
  const behaviorList = document.getElementById("behaviorList");

  function renderBehavior() {
    behaviorList.innerHTML = "<h4>Informações cadastradas</h4>";

    const behavior = selectedCat.comportamento;

    if (!behavior) {
      behaviorList.innerHTML +=
        "<p>Nenhuma informação cadastrada.</p>";
      return;
    }

    const fields = [
      ["Personalidade", behavior.personalidade],
      ["Medos e estresse", behavior.medos],
      ["Preferências e brincadeiras", behavior.preferencias],
      ["Convivência com outros animais", behavior.convivencia],
      ["Hábitos e comportamentos", behavior.habitos],
      ["Outras observações", behavior.observacoes]
    ];

    const card = document.createElement("div");
    card.className = "behavior-card";

    fields.forEach(function(field) {
      const paragraph = document.createElement("p");
      paragraph.textContent =
        field[0] + ": " + (field[1] || "Não informado");
      card.appendChild(paragraph);
    });

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Editar informações";

    editButton.addEventListener("click", function() {
      document.getElementById("behaviorPersonality").value =
        behavior.personalidade || "";

      document.getElementById("behaviorFears").value =
        behavior.medos || "";

      document.getElementById("behaviorPreferences").value =
        behavior.preferencias || "";

      document.getElementById("behaviorSocial").value =
        behavior.convivencia || "";

      document.getElementById("behaviorHabits").value =
        behavior.habitos || "";

      document.getElementById("behaviorNotes").value =
        behavior.observacoes || "";

      behaviorForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    card.appendChild(editButton);
    behaviorList.appendChild(card);
  }

  behaviorForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newBehavior = {
      personalidade: document.getElementById("behaviorPersonality").value.trim(),
      medos: document.getElementById("behaviorFears").value.trim(),
      preferencias: document.getElementById("behaviorPreferences").value.trim(),
      convivencia: document.getElementById("behaviorSocial").value.trim(),
      habitos: document.getElementById("behaviorHabits").value.trim(),
      observacoes: document.getElementById("behaviorNotes").value.trim()
    };

    updateSelectedCat({
      comportamento: newBehavior
    });

    renderBehavior();

    alert("Comportamento salvo com sucesso!");
  });

  renderBehavior();
  
  const tabButtons = document.querySelectorAll(".tab-button");
  const tabPanels = document.querySelectorAll(".tab-painel");

    tabButtons.forEach(function(button) {
      button.addEventListener("click", function() {
        const targetTab = button.dataset.tab;

        tabPanels.forEach(function(panel) {
          panel.hidden = true;
        });
        tabButtons.forEach(function(tabButton) {
          tabButton.classList.remove("active");
        });
        
        document.getElementById(targetTab).hidden = false;

        button.classList.add("active");
        
      });
    });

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
