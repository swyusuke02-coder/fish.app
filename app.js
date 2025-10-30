document.getElementById('catch-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const fishType = document.getElementById('fish-type').value;
  const fishSize = document.getElementById('fish-size').value;
  const catchDate = document.getElementById('catch-date').value;
  const note = document.getElementById('note').value;
  const photo = document.getElementById('photo').files[0];

  const reader = new FileReader();

  reader.onload = function (event) {
    const imageUrl = event.target.result;

    const catchData = {
      fishType,
      fishSize,
      catchDate,
      note,
      imageUrl
    };

    saveCatch(catchData);
    displayCatch(catchData);
    document.getElementById('catch-form').reset();
  };

  if (photo) {
    reader.readAsDataURL(photo);
  } else {
    const catchData = {
      fishType,
      fishSize,
      catchDate,
      note,
      imageUrl: null
    };
    saveCatch(catchData);
    displayCatch(catchData);
    document.getElementById('catch-form').reset();
  }
});

function saveCatch(data) {
  const catches = JSON.parse(localStorage.getItem('catches') || '[]');
  catches.push(data);
  localStorage.setItem('catches', JSON.stringify(catches));
}

function displayCatch(data) {
  const list = document.getElementById('catch-list');
  const item = document.createElement('div');
  item.className = 'catch-item';

  item.innerHTML = `
    <strong>${data.fishType}</strong> - ${data.fishSize}cm<br>
    📅 ${data.catchDate}<br>
    📝 ${data.note || ''}<br>
    ${data.imageUrl ? `<img src="${data.imageUrl}" width="200">` : ''}
  `;

  list.prepend(item);
}

window.addEventListener('load', () => {
  const catches = JSON.parse(localStorage.getItem('catches') || '[]');
  catches.forEach(displayCatch);
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/service-worker.js')
      .then(() => console.log('✅ Service Worker 登録成功'))
      .catch(err => console.error('❌ SW登録失敗:', err));
  });
}
