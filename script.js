fetch('config.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('container');

    data.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <div class="title">${item.name}</div>
        <div class="type">${item.type.toUpperCase()}</div>

        <div class="buttons">
          <button class="copy" onclick="copyConfig('${item.config}')">Copy</button>
          <button class="qr" onclick="toggleQR(${index})">QR</button>
        </div>

        <div class="status ${item.status}">
          ${item.status === 'active' ? 'Active' : 'Disabled'}
        </div>

        <div id="qr-${index}" class="qr-box"></div>
      `;

      container.appendChild(card);
    });

    window.data = data;
  });

function copyConfig(text) {
  navigator.clipboard.writeText(text);
  alert("کپی شد ✅");
}

function toggleQR(index) {
  const box = document.getElementById(`qr-${index}`);

  if (box.style.display === "flex") {
    box.style.display = "none";
    box.innerHTML = "";
  } else {
    box.style.display = "flex";
    new QRCode(box, window.data[index].config);
  }
}