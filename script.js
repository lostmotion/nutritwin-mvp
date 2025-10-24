// Обработка формы создания двойника
document.getElementById('profileForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const profile = {
    name: document.getElementById('name').value,
    age: document.getElementById('age').value,
    weight: document.getElementById('weight').value,
    goal: document.getElementById('goal').value,
    bio: document.getElementById('bio').value
  };
  localStorage.setItem('profile', JSON.stringify(profile));
  alert('Двойник создан!');
  const modal = bootstrap.Modal.getInstance(document.getElementById('profileModal'));
  modal.hide();
});

// Открытие модального окна при загрузке (если профиля нет)
window.onload = function() {
  if (!localStorage.getItem('profile')) {
    const modal = new bootstrap.Modal(document.getElementById('profileModal'));
    modal.show();
  }
};

// Логика чата
function sendMessage() {
  const userInput = document.getElementById('userInput').value;
  const chatBox = document.getElementById('chatBox');
  chatBox.innerHTML += <p class="text-end mb-1"><strong>Ты:</strong> ${userInput}</p>;

  if (userInput.toLowerCase().includes('вкусненькое') || userInput.toLowerCase().includes('поесть')) {
    chatBox.innerHTML += <p class="text-start mb-1"><strong>ИИ:</strong> Что ты сегодня ел? Это поможет мне подобрать лучшее блюдо.</p>;
    localStorage.setItem('chatState', 'awaitingFood');
  } else if (localStorage.getItem('chatState') === 'awaitingFood') {
    chatBox.innerHTML += <p class="text-start mb-1"><strong>ИИ:</strong> Спасибо! Давай подберём блюда...</p>;
    // showRecommendations(); // Добавим эту функцию позже
    localStorage.removeItem('chatState');
  }

  document.getElementById('userInput').value = '';
  chatBox.scrollTop = chatBox.scrollHeight;
}