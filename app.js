const FORMATS = {
  solo: [
    { title: "Восстановление после рабочей недели", desc: "Расслабляющий массаж спины и шейно-воротниковой зоны, травяной чай.", time: "60 / 90 мин" },
    { title: "Скрабирование и увлажнение тела", desc: "Мягкое обновление кожи и питательный уход с натуральными маслами.", time: "60 мин" },
    { title: "Антистресс для головы и лица", desc: "Снятие зажимов, лимфодренажный массаж и уходовая маска.", time: "45 / 60 мин" },
    { title: "Комплексный день перезагрузки", desc: "Последовательная программа ухода за телом и лицом с отдыхом.", time: "120 мин" }
  ],
  pair: [
    { title: "Парная СПА-программа", desc: "Одновременный сеанс расслабляющего ухода для двоих в отдельной зоне.", time: "90 мин" },
    { title: "Выходной вдвоём", desc: "Тёплый уход, скрабирование и отдых с чайной паузой.", time: "120 мин" }
  ],
  beauty: [
    { title: "Парикмахерские услуги и укладка", desc: "Стрижки, уходовые процедуры для волос и укладка к событию.", time: "По записи" },
    { title: "Косметический уход за лицом", desc: "Подбор уходовых программ по типу кожи.", time: "60 мин" }
  ]
};

const gridEl = document.getElementById("program-grid");
const progInput = document.getElementById("t-program");

function renderTab(tabKey) {
  const items = FORMATS[tabKey] || [];
  gridEl.innerHTML = items.map(item => `
    <article class="prog-card">
      <div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="prog-foot">
        <span>${item.time}</span>
        <button type="button" class="pick-btn" data-prog="${item.title} (${item.time})">Выбрать</button>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderTab(btn.dataset.tab);
  });
});

gridEl.addEventListener("click", e => {
  const b = e.target.closest(".pick-btn");
  if (!b) return;
  progInput.value = b.dataset.prog;
  document.getElementById("visit").scrollIntoView({ behavior: "smooth" });
  progInput.focus();
});

const form = document.getElementById("term-form");
const res = document.getElementById("t-res");
const pre = document.getElementById("t-pre");
const mail = document.getElementById("t-mail");
const copyBtn = document.getElementById("t-copy");
const statusEl = document.getElementById("t-status");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("t-name").value.trim();
  const phone = document.getElementById("t-phone").value.trim();
  const prog = progInput.value.trim();
  const agree = document.getElementById("t-agree").checked;

  if (!name || !phone || !prog || !agree) {
    res.hidden = false;
    pre.textContent = "Заполните имя, телефон, программу и подтвердите согласие.";
    return;
  }
  const text = `Запись в Терм Спа (Пенза, ул. Каляева, 7)\nИмя: ${name}\nТелефон: ${phone}\nПрограмма: ${prog}`;
  pre.textContent = text;
  res.hidden = false;
  statusEl.textContent = "";
  mail.href = `mailto:plaza625@gmail.com?subject=${encodeURIComponent("Запись в Терм Спа: " + name)}&body=${encodeURIComponent(text)}`;
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(pre.textContent);
    statusEl.textContent = "Скопировано. Телефон: +7 (982) 792-05-84.";
  } catch { statusEl.textContent = "Выделите текст вручную."; }
});

document.querySelectorAll("[data-modal]").forEach(t => {
  t.addEventListener("click", () => {
    const m = document.getElementById(t.dataset.modal);
    if (m) m.hidden = false;
  });
});
document.querySelectorAll(".modal").forEach(m => {
  m.addEventListener("click", e => {
    if (e.target === m || e.target.hasAttribute("data-close")) m.hidden = true;
  });
});

renderTab("solo");
