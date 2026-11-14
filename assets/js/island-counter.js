const counter = document.getElementById("runningdays");
const startYear = 2023;
const startMonth = 9;
const startDay = 24;
const millisecondsPerDay = 24 * 60 * 60 * 1000;

function updateIslandCounter() {
  const now = new Date();
  // Compare local calendar dates on a UTC timeline to account for DST.
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  let months = Math.max(0, (now.getFullYear() - startYear) * 12 + now.getMonth() - startMonth);
  if (months > 0 && now.getDate() < startDay) months--;

  const anniversary = Date.UTC(startYear, startMonth + months, startDay);
  const duration = [
    [Math.floor(months / 12), "year"],
    [months % 12, "month"],
    [Math.max(0, (today - anniversary) / millisecondsPerDay), "day"],
  ]
    .filter(([value]) => value > 0)
    .map(([value, unit]) => `${value} ${unit}${value === 1 ? "" : "s"}`);

  counter.textContent = ` · Island age: ${duration.join(", ") || "0 days"}`;
}

updateIslandCounter();
setInterval(updateIslandCounter, 60_000);
