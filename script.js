// Registrar Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(() => {
    console.log("Service Worker registrado!");
  });
}

// Criar calendário
const calendar = document.getElementById("calendar");
const scheduleSection = document.getElementById("schedule");
const selectedDayTitle = document.getElementById("selected-day");
const hoursList = document.getElementById("hours-list");

const now = new Date();
const year = now.getFullYear();
const month = now.getMonth();
const daysInMonth = new Date(year, month + 1, 0).getDate();

const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

// Renderiza dias
for (let day = 1; day <= daysInMonth; day++) {
  const date = new Date(year, month, day);
  const div = document.createElement("div");
  div.className = "day";
  div.innerText = `${day}\n${weekDays[date.getDay()]}`;
  div.onclick = () => openSchedule(day);
  calendar.appendChild(div);
}

// Abre agenda do dia
function openSchedule(day) {
  scheduleSection.classList.remove("hidden");
  selectedDayTitle.innerText = `Horários do dia ${day}/${month+1}/${year}`;
  hoursList.innerHTML = "";

  for (let h = 8; h <= 20; h++) {
    const li = document.createElement("li");
    li.innerHTML = `${h}:00 
      <button onclick="scheduleEvent(${day}, ${month}, ${year}, ${h})">Agendar</button>`;
    hoursList.appendChild(li);
  }
}

// Armazena eventos
let events = JSON.parse(localStorage.getItem("kalendria-events")) || [];

function scheduleEvent(day, month, year, hour) {
  const eventDate = new Date(year, month, day, hour, 0, 0);
  events.push(eventDate);
  localStorage.setItem("kalendria-events", JSON.stringify(events));
  alert(`Evento agendado para ${eventDate.toLocaleString()}`);
}

// Checa notificações a cada minuto
setInterval(() => {
  const now = new Date();
  events.forEach(eventDate => {
    const e = new Date(eventDate);
    const diff = e - now;
    if (diff > 0 && diff <= 30 * 60 * 1000) {
      notify(`Você tem um evento às ${e.getHours()}:00`);
    }
  });
}, 60000);

// Notificação
function notify(msg) {
  if (Notification.permission === "granted") {
    new Notification("Kalendria", { body: msg });
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        new Notification("Kalendria", { body: msg });
      }
    });
  }
}
