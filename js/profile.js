document.getElementById("petForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const petInfo = {
      name: document.getElementById("petName").value,
      breed: document.getElementById("breed").value,
      age: document.getElementById("age").value,
      notes: document.getElementById("notes").value
    };
    localStorage.setItem("petProfile", JSON.stringify(petInfo));
    alert("Pet info saved!");
  });
  