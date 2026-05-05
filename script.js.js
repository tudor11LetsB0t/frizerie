<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="UTF-8">
<title>YANIS_CUTS</title>

<link rel="stylesheet" href="style.css">

<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"></script>

</head>
<body>

<header>
  <h1>YANIS_CUTS 👑</h1>
  <p>La cel mai bun preț!</p>
</header>

<section class="programare">
  <h2>Rezervă o programare</h2>

  <form id="form">
    <input type="text" id="nume" placeholder="Nume" required>
    <input type="tel" id="telefon" placeholder="Telefon" required>

    <input type="date" id="data" required>

    <select id="ora">
      <option>09:00</option>
      <option>10:00</option>
      <option>11:00</option>
      <option>12:00</option>
      <option>13:00</option>
      <option>14:00</option>
      <option>15:00</option>
      <option>16:00</option>
      <option>17:00</option>
      <option>18:00</option>
    </select>

    <button>Rezervă</button>
  </form>

  <p id="msg"></p>
</section>

<section class="contact">
  <p>📍 Șoseaua Ghermănești 122</p>
  <p>📞 0786297671</p>
</section>

<script src="script.js"></script>
</body>
// 
window.open(`https://wa.me/40786297671?text=Programare noua: ${nume}, ${data} la ${ora}, telefon: ${telefon}`);
// Confirmare pe pagina
document.getElementById("msg").innerText = `Programare confirmata! Te asteptam pe ${data} la ${ora} ✂️`;

// Mesaj WhatsApp catre client (optional)
window.open(`https://wa.me/40${telefon}?text=Salut ${nume}! Programarea ta la YANIS_CUTS pe ${data} la ${ora} a fost confirmata. Ne vedem acolo!`);
await db.collection("programari").add({...})
</html>