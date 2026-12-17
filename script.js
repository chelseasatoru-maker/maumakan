const foods = [
  {name:"Ayam Geprek",icon:"🍗",jenis:["ayam","nasi"],rasa:["pedas","gurih"],budget:"hemat",desc:"Ayam renyah dengan sambal dan nasi hangat.",price:"Mulai sekitar Rp12.000"},
  {name:"Mie Ayam",icon:"🍜",jenis:["mie","ayam"],rasa:["gurih"],budget:"hemat",desc:"Mie kenyal dengan topping ayam yang gurih.",price:"Mulai sekitar Rp10.000"},
  {name:"Bakso Pedas",icon:"🍲",jenis:["bakso"],rasa:["pedas","gurih"],budget:"hemat",desc:"Kuah hangat dengan sensasi pedas.",price:"Mulai sekitar Rp12.000"},
  {name:"Nasi Goreng",icon:"🍳",jenis:["nasi"],rasa:["pedas","gurih"],budget:"hemat",desc:"Menu praktis dengan rasa gurih dan bisa dibuat pedas.",price:"Mulai sekitar Rp13.000"},
  {name:"Roti Cokelat",icon:"🥪",jenis:["roti"],rasa:["manis"],budget:"hemat",desc:"Camilan roti dengan isian cokelat manis.",price:"Mulai sekitar Rp8.000"},
  {name:"Pancake",icon:"🥞",jenis:["dessert","roti"],rasa:["manis"],budget:"sedang",desc:"Pancake lembut untuk pencinta makanan manis.",price:"Mulai sekitar Rp20.000"},
  {name:"Mie Pedas",icon:"🌶️",jenis:["mie"],rasa:["pedas","gurih"],budget:"sedang",desc:"Mie berbumbu dengan level pedas sesuai selera.",price:"Mulai sekitar Rp18.000"},
  {name:"Es Buah",icon:"🍧",jenis:["dessert"],rasa:["manis","segar"],budget:"hemat",desc:"Pilihan segar dan manis untuk cuaca panas.",price:"Mulai sekitar Rp10.000"}
];

const form = document.getElementById("food-form");
if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    const jenis = [...form.querySelectorAll('input[name="jenis"]:checked')].map(x => x.value);
    const rasa = [...form.querySelectorAll('input[name="rasa"]:checked')].map(x => x.value);
    const budget = form.querySelector('input[name="budget"]:checked');
    const message = document.getElementById("form-message");
    if (jenis.length === 0 && rasa.length === 0) {
      message.textContent = "Pilih minimal satu jenis makanan atau rasa dulu, ya.";
      return;
    }
    if (!budget) {
      message.textContent = "Jangan lupa pilih budget makananmu.";
      return;
    }
    localStorage.setItem("maumakanPreferences", JSON.stringify({jenis, rasa, budget:budget.value}));
    window.location.href = "hasil.html";
  });
}

const results = document.getElementById("results");
if (results) {
  const saved = JSON.parse(localStorage.getItem("maumakanPreferences") || "null");
  const summary = document.getElementById("summary");
  if (!saved) {
    summary.textContent = "Kamu belum memilih preferensi. Yuk, tentukan dulu makanan yang kamu inginkan.";
    results.innerHTML = '<a class="button" href="pilih.html">Pilih makanan</a>';
  } else {
    const budgetLabels = {hemat:"di bawah Rp15.000",sedang:"Rp15.000–30.000",bebas:"di atas Rp30.000"};
    summary.textContent = `Pilihanmu: ${[...saved.jenis,...saved.rasa].join(", ") || "bebas"} · Budget ${budgetLabels[saved.budget]}.`;
    const ranked = foods.map(food => {
      let score = 0;
      saved.jenis.forEach(v => { if(food.jenis.includes(v)) score += 2; });
      saved.rasa.forEach(v => { if(food.rasa.includes(v)) score += 2; });
      if(saved.budget === "bebas" || food.budget === saved.budget || (saved.budget === "sedang" && food.budget === "hemat")) score += 1;
      return {...food,score};
    }).filter(food => food.score > 0).sort((a,b) => b.score-a.score).slice(0,6);
    if (!ranked.length) {
      results.innerHTML = "<p>Belum ada rekomendasi yang cocok. Coba ubah pilihanmu, ya.</p>";
    } else {
      results.innerHTML = ranked.map(food => `<article class="result-card"><div class="food-icon">${food.icon}</div><h2>${food.name}</h2><p>${food.desc}</p><p><strong>${food.price}</strong></p><span class="match">Cocok dengan pilihanmu</span></article>`).join("");
    }
  }
}
