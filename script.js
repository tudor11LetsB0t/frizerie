// CONFIG FIREBASE (pune-l pe al tau aici)
const firebaseConfig = {
  apiKey: "API_KEY",
  authDomain: "PROJECT_ID.firebaseapp.com",
  projectId: "PROJECT_ID",
};

// init
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// rezervare
document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nume = document.getElementById("nume").value;
  const telefon = document.getElementById("telefon").value;
  const data = document.getElementById("data").value;
  const ora = document.getElementById("ora").value;

  // verificare daca ora e ocupata
  const query = await db.collection("programari")
    .where("data","==",data)
    .where("ora","==",ora)
    .get();

  if (!query.empty) {
    document.getElementById("msg").innerText = "Ora este deja ocupată!";
    return;
  }

  // salvare
  await db.collection("programari").add({
    nume, telefon, data, ora
  });

  document.getElementById("msg").innerText = "Programare confirmată!";
});
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
};