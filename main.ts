import { Serie } from './serie.js';
import { series } from './data.js';

const seriesTbody: HTMLElement = document.getElementById('series')!;
const avgSeasonsElem: HTMLElement = document.getElementById('avg-seasons')!;

renderSeriesTable(series);
renderAverageSeasons(series);

function renderSeriesTable(items: Serie[]): void {
  clearTable();
  items.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>
    `;
    seriesTbody.appendChild(tr);
  });
}

function renderAverageSeasons(items: Serie[]): void {
  if (items.length === 0) {
    avgSeasonsElem.textContent = 'Promedio de temporadas: 0';
    return;
  }
  const total = items.reduce((acc, s) => acc + s.seasons, 0);
  const avg = total / items.length;
  avgSeasonsElem.textContent = `Promedio de temporadas: ${avg.toFixed(2)}`;
}

function clearTable(): void {
  while (seriesTbody.firstChild) {
    seriesTbody.removeChild(seriesTbody.firstChild);
  }
}
