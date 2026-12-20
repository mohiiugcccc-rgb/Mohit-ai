const form = document.getElementById('form');
const input = document.getElementById('message');
const chat = document.getElementById('chat');

function addBubble(text, kind) {
  const el = document.createElement('div');
  el.className = `bubble ${kind}`;
  el.textContent = text;
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  addBubble(message, 'user');
  input.value = '';
  addBubble('आपका संदेश मिल गया। अभी यह डेमो मोड है; असली AI जवाब पाने के लिए सर्वर/API कनेक्शन जोड़ना होगा।', 'bot');
});
