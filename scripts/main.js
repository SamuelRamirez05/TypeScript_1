import { series } from './data.js';
var seriesTbody = document.getElementById('series');
var avgSeasonsElem = document.getElementById('avg-seasons');
renderSeriesTable(series);
renderAverageSeasons(series);
function renderSeriesTable(items) {
    clearTable();
    items.forEach(function (s) {
        var tr = document.createElement('tr');
        tr.innerHTML = "\n      <td>".concat(s.id, "</td>\n      <td>").concat(s.name, "</td>\n      <td>").concat(s.channel, "</td>\n      <td>").concat(s.seasons, "</td>\n    ");
        seriesTbody.appendChild(tr);
    });
}
function renderAverageSeasons(items) {
    if (items.length === 0) {
        avgSeasonsElem.textContent = 'Promedio de temporadas: 0';
        return;
    }
    var total = items.reduce(function (acc, s) { return acc + s.seasons; }, 0);
    var avg = total / items.length;
    avgSeasonsElem.textContent = "Promedio de temporadas: ".concat(avg.toFixed(2));
}
function clearTable() {
    while (seriesTbody.firstChild) {
        seriesTbody.removeChild(seriesTbody.firstChild);
    }
}
