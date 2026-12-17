const foodGroups = [
  // 1. AYAM — 34 pilihan
  ["ayam", [
    ["Ayam Geprek","🍗",["pedas","gurih"],"hemat"],
    ["Ayam Penyet","🍗",["pedas","gurih"],"hemat"],
    ["Ayam Goreng","🍗",["gurih"],"hemat"],
    ["Ayam Bakar","🍗",["manis","gurih"],"sedang"],
    ["Ayam Kremes","🍗",["gurih"],"hemat"],
    ["Ayam Rica-Rica","🍗",["pedas"],"sedang"],
    ["Ayam Woku","🍗",["pedas","segar"],"sedang"],
    ["Ayam Opor","🍗",["gurih"],"sedang"],
    ["Ayam Gulai","🍗",["gurih","pedas"],"sedang"],
    ["Ayam Kecap","🍗",["manis","gurih"],"hemat"],
    ["Ayam Teriyaki","🍗",["manis","gurih"],"sedang"],
    ["Chicken Katsu","🍗",["gurih"],"sedang"],
    ["Ayam Yakiniku","🍗",["manis","gurih"],"sedang"],
    ["Chicken Steak","🍗",["gurih"],"sedang"],
    ["Ayam Crispy","🍗",["gurih"],"hemat"],
    ["Popcorn Chicken","🍗",["gurih"],"hemat"],
    ["Chicken Cordon Bleu","🍗",["gurih"],"bebas"],
    ["Ayam Salted Egg","🍗",["gurih"],"sedang"],
    ["Ayam Mentai","🍗",["gurih"],"sedang"],
    ["Ayam Sambal Matah","🍗",["pedas","segar"],"sedang"],
    ["Ayam Sambal Ijo","🍗",["pedas","gurih"],"hemat"],
    ["Ayam Kalasan","🍗",["manis","gurih"],"sedang"],
    ["Ayam Taliwang","🍗",["pedas"],"sedang"],
    ["Ayam Betutu","🍗",["pedas","gurih"],"bebas"],
    ["Ayam Lodho","🍗",["pedas","gurih"],"sedang"],
    ["Ayam Semur","🍗",["manis","gurih"],"sedang"],
    ["Ayam Kari","🍗",["gurih","pedas"],"sedang"],
    ["Sup Ayam","🍗",["gurih","segar"],"hemat"],
    ["Soto Ayam","🍗",["gurih","segar"],"hemat"],
    ["Sate Ayam","🍢",["manis","gurih"],"sedang"],
    ["Tongseng Ayam","🍲",["pedas","manis"],"sedang"],
    ["Ayam Lada Hitam","🍗",["pedas","gurih"],"sedang"],
    ["Ayam Madu","🍗",["manis","gurih"],"sedang"],
    ["Ayam Saus Padang","🍗",["pedas","gurih"],"sedang"]
  ]],

  // 2. MIE — 34 pilihan
  ["mie", [
    ["Mie Ayam","🍜",["gurih"],"hemat"],
    ["Bakmi Jawa","🍜",["gurih"],"hemat"],
    ["Mie Goreng Jawa","🍜",["manis","gurih"],"hemat"],
    ["Mie Tek-Tek","🍜",["pedas","gurih"],"hemat"],
    ["Mie Aceh","🍜",["pedas","gurih"],"sedang"],
    ["Mie Celor","🍜",["gurih"],"sedang"],
    ["Mie Kocok","🍜",["gurih","segar"],"sedang"],
    ["Mie Kuah","🍜",["gurih"],"hemat"],
    ["Mie Goreng","🍜",["manis","gurih"],"hemat"],
    ["Mie Pedas","🍜",["pedas"],"hemat"],
    ["Ramen Shoyu","🍜",["gurih"],"bebas"],
    ["Ramen Miso","🍜",["gurih"],"bebas"],
    ["Ramen Tonkotsu","🍜",["gurih"],"bebas"],
    ["Udon","🍜",["gurih"],"sedang"],
    ["Soba","🍜",["gurih","segar"],"bebas"],
    ["Yakisoba","🍜",["manis","gurih"],"bebas"],
    ["Spaghetti Bolognese","🍝",["gurih"],"sedang"],
    ["Spaghetti Carbonara","🍝",["gurih"],"sedang"],
    ["Aglio Olio","🍝",["pedas","gurih"],"sedang"],
    ["Fettuccine Alfredo","🍝",["gurih"],"bebas"],
    ["Lasagna","🍝",["gurih"],"bebas"],
    ["Kwetiau Goreng","🍜",["manis","gurih"],"sedang"],
    ["Kwetiau Kuah","🍜",["gurih","segar"],"sedang"],
    ["Bihun Goreng","🍜",["manis","gurih"],"hemat"],
    ["Bihun Kuah","🍜",["gurih","segar"],"hemat"],
    ["Soun Goreng","🍜",["gurih"],"hemat"],
    ["Laksa","🍜",["pedas","gurih"],"sedang"],
    ["Pho","🍜",["gurih","segar"],"bebas"],
    ["Pad Thai","🍜",["manis","gurih"],"bebas"],
    ["Macaroni Schotel","🍝",["gurih"],"sedang"],
    ["Macaroni Goreng","🍝",["pedas","gurih"],"hemat"],
    ["Seblak Mie","🍜",["pedas","gurih"],"hemat"],
    ["Mie Nyemek","🍜",["pedas","gurih"],"hemat"],
    ["Mie Lidi","🍜",["pedas","gurih"],"hemat"]
  ]],

  // 3. NASI — 34 pilihan
  ["nasi", [
    ["Nasi Goreng","🍚",["pedas","gurih"],"hemat"],
    ["Nasi Uduk","🍚",["gurih"],"hemat"],
    ["Nasi Kuning","🍚",["gurih"],"hemat"],
    ["Nasi Liwet","🍚",["gurih"],"sedang"],
    ["Nasi Pecel","🍚",["pedas","gurih"],"hemat"],
    ["Nasi Rawon","🍚",["gurih","segar"],"sedang"],
    ["Nasi Padang","🍚",["pedas","gurih"],"sedang"],
    ["Nasi Campur","🍚",["gurih"],"sedang"],
    ["Nasi Rames","🍚",["gurih"],"hemat"],
    ["Nasi Bakar","🍚",["pedas","gurih"],"sedang"],
    ["Nasi Tim","🍚",["gurih"],"sedang"],
    ["Nasi Kebuli","🍚",["gurih"],"bebas"],
    ["Nasi Briyani","🍚",["gurih"],"bebas"],
    ["Nasi Hainam","🍚",["gurih"],"sedang"],
    ["Nasi Katsu","🍚",["gurih","manis"],"sedang"],
    ["Nasi Telur","🍚",["gurih","pedas"],"hemat"],
    ["Nasi Ayam Mentega","🍚",["manis","gurih"],"sedang"],
    ["Nasi Goreng Seafood","🍚",["gurih"],"bebas"],
    ["Nasi Goreng Kambing","🍚",["pedas","gurih"],"sedang"],
    ["Nasi Goreng Kampung","🍚",["pedas","gurih"],"hemat"],
    ["Nasi Goreng Pete","🍚",["pedas","gurih"],"hemat"],
    ["Nasi Goreng Mawut","🍚",["pedas","gurih"],"hemat"],
    ["Nasi Tutug Oncom","🍚",["gurih","pedas"],"sedang"],
    ["Nasi Megono","🍚",["gurih"],"hemat"],
    ["Nasi Gudeg","🍚",["manis","gurih"],"sedang"],
    ["Nasi Lengko","🍚",["gurih","segar"],"hemat"],
    ["Nasi Empal","🍚",["manis","gurih"],"sedang"],
    ["Nasi Pindang","🍚",["gurih","segar"],"sedang"],
    ["Nasi Jagung","🍚",["gurih"],"hemat"],
    ["Nasi Kapau","🍚",["pedas","gurih"],"sedang"],
    ["Nasi Bogana","🍚",["gurih"],"sedang"],
    ["Nasi Ulam","🍚",["gurih","segar"],"sedang"],
    ["Nasi Kuning Ayam","🍚",["gurih"],"sedang"],
    ["Nasi Goreng Kimchi","🍚",["pedas","gurih"],"sedang"]
  ]],

  // 4. BAKSO — 34 pilihan
  ["bakso", [
    ["Bakso Urat","🍲",["gurih"],"hemat"],
    ["Bakso Halus","🍲",["gurih"],"hemat"],
    ["Bakso Telur","🍲",["gurih"],"sedang"],
    ["Bakso Beranak","🍲",["gurih"],"sedang"],
    ["Bakso Mercon","🍲",["pedas"],"sedang"],
    ["Bakso Aci","🍲",["pedas","gurih"],"hemat"],
    ["Bakso Ikan","🍲",["gurih"],"sedang"],
    ["Bakso Udang","🍲",["gurih"],"sedang"],
    ["Bakso Ayam","🍲",["gurih"],"hemat"],
    ["Bakso Sapi","🍲",["gurih"],"sedang"],
    ["Bakso Malang","🍲",["gurih","segar"],"sedang"],
    ["Bakso Solo","🍲",["gurih","segar"],"hemat"],
    ["Bakso Bakar","🍢",["manis","gurih"],"sedang"],
    ["Bakso Goreng","🍲",["gurih"],"hemat"],
    ["Bakso Keju","🍲",["gurih"],"sedang"],
    ["Bakso Jumbo","🍲",["gurih"],"sedang"],
    ["Bakso Lava","🍲",["pedas"],"sedang"],
    ["Bakso Mozarella","🍲",["gurih"],"sedang"],
    ["Bakso Tahu","🍲",["gurih"],"hemat"],
    ["Bakso Cuanki","🍲",["pedas","gurih"],"hemat"],
    ["Bakso Kuah Pedas","🍲",["pedas"],"hemat"],
    ["Bakso Iga","🍲",["gurih"],"bebas"],
    ["Bakso Tetelan","🍲",["gurih"],"sedang"],
    ["Bakso Kikil","🍲",["gurih"],"sedang"],
    ["Bakso Sumsum","🍲",["gurih"],"bebas"],
    ["Bakso Seafood","🍲",["gurih"],"bebas"],
    ["Bakso Pangsit","🍲",["gurih"],"sedang"],
    ["Bakso Tahu Goreng","🍲",["gurih"],"hemat"],
    ["Bakso Crispy","🍲",["gurih"],"sedang"],
    ["Bakso Kuah Bening","🍲",["gurih","segar"],"hemat"],
    ["Bakso Kuah Kari","🍲",["pedas","gurih"],"sedang"],
    ["Bakso Kuah Tomyam","🍲",["pedas","segar"],"sedang"],
    ["Bakso Mercon Keju","🍲",["pedas","gurih"],"sedang"],
    ["Bakso Jamur","🍲",["gurih"],"sedang"]
  ]],

  // 5. ROTI — 34 pilihan
  ["roti", [
    ["Roti Bakar Cokelat","🍞",["manis"],"hemat"],
    ["Roti Bakar Keju","🍞",["manis","gurih"],"hemat"],
    ["Roti Bakar Srikaya","🍞",["manis"],"hemat"],
    ["Roti Bakar Telur","🍞",["gurih"],"hemat"],
    ["Roti Maryam","🫓",["manis","gurih"],"hemat"],
    ["Roti Canai","🫓",["gurih"],"sedang"],
    ["Roti John","🥪",["gurih"],"sedang"],
    ["Roti Isi Ayam","🥪",["gurih"],"sedang"],
    ["Roti Isi Daging","🥪",["gurih"],"sedang"],
    ["Roti Tuna","🥪",["gurih","segar"],"sedang"],
    ["Roti Abon","🍞",["manis","gurih"],"hemat"],
    ["Roti Sobek","🍞",["manis"],"sedang"],
    ["Roti Sisir","🍞",["manis"],"hemat"],
    ["Roti Tawar Panggang","🍞",["gurih"],"hemat"],
    ["Sandwich Telur","🥪",["gurih"],"sedang"],
    ["Sandwich Tuna","🥪",["gurih","segar"],"sedang"],
    ["Sandwich Ayam","🥪",["gurih"],"sedang"],
    ["Grilled Cheese","🥪",["gurih"],"sedang"],
    ["Garlic Bread","🥖",["gurih"],"sedang"],
    ["Baguette","🥖",["gurih"],"sedang"],
    ["Croissant","🥐",["gurih","manis"],"sedang"],
    ["Danish Pastry","🥐",["manis"],"sedang"],
    ["Cinnamon Roll","🥐",["manis"],"sedang"],
    ["Donat","🍩",["manis"],"hemat"],
    ["Bomboloni","🍩",["manis"],"sedang"],
    ["Roti Goreng","🍞",["manis","gurih"],"hemat"],
    ["Pizza Bread","🍕",["gurih"],"sedang"],
    ["Burger","🍔",["gurih"],"sedang"],
    ["Beef Burger","🍔",["gurih"],"bebas"],
    ["Chicken Burger","🍔",["gurih"],"sedang"],
    ["Kebab","🌯",["gurih","pedas"],"sedang"],
    ["Roti Isi Cokelat","🍞",["manis"],"hemat"],
    ["Roti Pisang","🍞",["manis"],"hemat"],
    ["Roti Sosis","🌭",["gurih"],"sedang"]
  ]],

  // 6. DESSERT — 34 pilihan
  ["dessert", [
    ["Es Buah","🍧",["manis","segar"],"hemat"],
    ["Es Teler","🥑",["manis","segar"],"hemat"],
    ["Es Campur","🍧",["manis","segar"],"hemat"],
    ["Es Krim","🍨",["manis"],"hemat"],
    ["Gelato","🍨",["manis"],"sedang"],
    ["Sorbet Buah","🍧",["manis","segar"],"sedang"],
    ["Puding Cokelat","🍮",["manis"],"hemat"],
    ["Puding Buah","🍮",["manis","segar"],"hemat"],
    ["Panna Cotta","🍮",["manis"],"bebas"],
    ["Tiramisu","🍰",["manis"],"bebas"],
    ["Cheesecake","🍰",["manis"],"sedang"],
    ["Brownies","🍫",["manis"],"hemat"],
    ["Cookies","🍪",["manis"],"hemat"],
    ["Waffle","🧇",["manis"],"sedang"],
    ["Pancake","🥞",["manis"],"sedang"],
    ["Crepes","🥞",["manis"],"sedang"],
    ["Churros","🍩",["manis"],"sedang"],
    ["Mochi","🍡",["manis"],"sedang"],
    ["Dorayaki","🥞",["manis"],"hemat"],
    ["Klepon","🍡",["manis"],"hemat"],
    ["Onde-Onde","🍡",["manis"],"hemat"],
    ["Kolak Pisang","🍌",["manis"],"hemat"],
    ["Bubur Sumsum","🥣",["manis"],"hemat"],
    ["Bubur Ketan Hitam","🥣",["manis"],"hemat"],
    ["Pisang Cokelat","🍌",["manis"],"hemat"],
    ["Pisang Nugget","🍌",["manis"],"sedang"],
    ["Martabak Manis","🥞",["manis"],"sedang"],
    ["Terang Bulan","🥞",["manis"],"sedang"],
    ["Banana Split","🍌",["manis"],"sedang"],
    ["Parfait","🍨",["manis","segar"],"bebas"],
    ["Salad Buah","🍓",["manis","segar"],"sedang"],
    ["Mango Sticky Rice","🥭",["manis"],"bebas"],
    ["Cendol","🥤",["manis","segar"],"hemat"],
    ["Puding Mangga","🥭",["manis","segar"],"sedang"]
  ]]
];

const foods = foodGroups.flatMap(([jenis, items]) =>
  items.map(([name, icon, rasa, budget]) => ({
    name,
    icon,
    jenis: [jenis],
    rasa,
    budget
  }))
);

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
    }).filter(food =>
    (saved.jenis.length === 0 ||
        saved.jenis.some(v => food.jenis.includes(v))) &&
    (saved.rasa.length === 0 ||
        saved.rasa.some(v => food.rasa.includes(v))) &&
    (saved.budget === "bebas" ||
        food.budget === saved.budget)
).sort((a,b) => b.score-a.score).slice(0,6);
    if (!ranked.length) {
      results.innerHTML = "<p>Belum ada rekomendasi yang cocok. Coba ubah pilihanmu, ya.</p>";
    } else {
     results.innerHTML = ranked.map(food => `
  <article class="result-card">
    <div class="food-icon">${food.icon}</div>
    <h2>${food.name}</h2>
    <p>Jenis: ${food.jenis.join(", ")}</p>
    <p>Rasa: ${food.rasa.join(", ")}</p>
    <p><strong>Budget: ${
      food.budget === "hemat" ? "Di bawah Rp15.000" :
      food.budget === "sedang" ? "Rp15.000–30.000" :
      "Di atas Rp30.000"
    }</strong></p>
    <span class="match">Cocok dengan pilihanmu</span>
  </article>
`).join("");
    }
  }
}
