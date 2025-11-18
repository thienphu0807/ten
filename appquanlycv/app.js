const form = document.getElementById("reminder-form");
const remindersList = document.getElementById("reminders");

const reminders = [
  { title: "Gọi điện cho khách hàng", date: "2024-04-05" },
  { title: "Chuẩn bị báo cáo tuần", date: "2024-04-07" },
];

const formatter = new Intl.DateTimeFormat("vi-VN", {
  weekday: "short",
  day: "2-digit",
  month: "2-digit",
});

function renderReminders() {
  remindersList.innerHTML = reminders
    .map(
      (item) => `
        <li class="reminder-item">
          <strong>${item.title}</strong>
          <span>${formatter.format(new Date(item.date))}</span>
        </li>
      `,
    )
    .join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = form.title.value.trim();
  const date = form.date.value;

  if (!title || !date) {
    return;
  }

  reminders.unshift({ title, date });
  renderReminders();
  form.reset();
  form.title.focus();
});

renderReminders();
