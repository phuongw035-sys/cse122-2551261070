/**
 * Return Vietnamese greeting string based on the current hour (0-23).
 * @param {number} hour
 * @returns {string}
 */
function getGreetingByHour(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour <= 17) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

/**
 * Format a Date object to a Vietnamese weekday name.
 * @param {Date} date
 * @returns {string}
 */
function getVietnameseWeekday(date) {
  return new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
}

/**
 * Validate and build a Date object without calendar rollover (e.g. Feb 30).
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @returns {Date | null}
 */
function createValidDate(day, month, year) {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    return null;
  }
  if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const date = new Date(year, month - 1, day);
  date.setFullYear(year);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-lich");
  const dayInput = document.getElementById("day-input");
  const monthInput = document.getElementById("month-input");
  const yearInput = document.getElementById("year-input");

  const yearDisplay = document.getElementById("year-display");
  const monthDisplay = document.getElementById("month-display");
  const dayDisplay = document.getElementById("day-display");
  const weekdayDisplay = document.getElementById("weekday-display");
  const greetingDisplay = document.getElementById("loi-chao");
  const errorDisplay = document.getElementById("error-message");

  function updateGreeting() {
    const currentHour = new Date().getHours();
    greetingDisplay.textContent = getGreetingByHour(currentHour);
  }

  function renderCalendar(day, month, year) {
    const validDate = createValidDate(day, month, year);
    if (!validDate) {
      errorDisplay.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.";
      errorDisplay.hidden = false;
      return;
    }

    errorDisplay.hidden = true;
    errorDisplay.textContent = "";

    yearDisplay.textContent = String(year);
    monthDisplay.textContent = `Tháng ${month}`;
    dayDisplay.textContent = String(day);
    weekdayDisplay.textContent = getVietnameseWeekday(validDate);
    updateGreeting();
  }

  renderCalendar(
    Number(dayInput.value),
    Number(monthInput.value),
    Number(yearInput.value)
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const day = Number(dayInput.value);
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);

    renderCalendar(day, month, year);
  });
});
