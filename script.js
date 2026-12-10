const gallery = document.getElementById("gallery");

candlesArray.forEach((candle, index) => {
  gallery.innerHTML += `
    <div class="card" tabindex="0" data-index="${index}" aria-label="View ${candle.name}">
      <img src="${candle.image}" alt="${candle.name}">
    </div>
  `;
});