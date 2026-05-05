const firebaseConfig = {
  apiKey: "API_KEY",
  authDomain: "PROJECT_ID.firebaseapp.com",
  projectId: "PROJECT_ID",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const lista = document.getElementById("lista");

db.collection("programari").onSnapshot(snapshot => {
  lista.innerHTML = "";

  snapshot.forEach(doc => {
    const d = doc.data();
    const li = document.createElement("li");
    li.innerText = `${d.nume} - ${d.data} ${d.ora}`;
    lista.appendChild(li);
  });
});
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
};
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
};