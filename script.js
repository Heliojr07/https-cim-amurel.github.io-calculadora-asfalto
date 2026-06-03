const moeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

const numero = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function valor(id) {
  const element = document.getElementById(id);
  return Number(String(element.value).replace(',', '.')) || 0;
}

function texto(id) {
  return document.getElementById(id).value.trim();
}

function hojeBR() {
  return new Date().toLocaleDateString('pt-BR');
}

function setText(id, content) {
  document.getElementById(id).textContent = content;
}

document.getElementById('calcForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const municipio = texto('municipio');
  const obra = texto('obra');
  const local = texto('local');
  const extensao = valor('extensao');
  const largura = valor('largura');
  const espessuraCm = valor('espessura');
  const distancia = valor('distancia');
  const precoTon = valor('precoTon');
  const precoKmTon = valor('precoKmTon');
  const densidade = valor('densidade');

  const espessuraM = espessuraCm / 100;
  const area = extensao * largura;
  const volume = area * espessuraM;
  const toneladas = volume * densidade;
  const valorCbuq = toneladas * precoTon;
  const qtdTransporte = toneladas * distancia;
  const valorTransporte = qtdTransporte * precoKmTon;
  const total = valorCbuq + valorTransporte;

  setText('area', numero.format(area));
  setText('volume', numero.format(volume));
  setText('toneladas', numero.format(toneladas));
  setText('calcCbuq', `${numero.format(toneladas)} t × ${moeda.format(precoTon)}`);
  setText('calcTransporte', `${numero.format(toneladas)} t × ${numero.format(distancia)} km × ${moeda.format(precoKmTon)}`);
  setText('valorCbuq', moeda.format(valorCbuq));
  setText('valorTransporte', moeda.format(valorTransporte));
  setText('total', moeda.format(total));

  setText('pMunicipio', municipio || '-');
  setText('pObra', obra || '-');
  setText('pLocal', local || '-');
  setText('pData', hojeBR());

  setText('pExtensao', `${numero.format(extensao)} m`);
  setText('pLargura', `${numero.format(largura)} m`);
  setText('pEspessura', `${numero.format(espessuraCm)} cm (${numero.format(espessuraM)} m)`);
  setText('pDistancia', `${numero.format(distancia)} km`);
  setText('pDensidade', `${numero.format(densidade)} t/m³`);

  setText('pMemArea', `${numero.format(extensao)} m × ${numero.format(largura)} m`);
  setText('pArea', `${numero.format(area)} m²`);

  setText('pMemVolume', `${numero.format(area)} m² × ${numero.format(espessuraM)} m`);
  setText('pVolume', `${numero.format(volume)} m³`);

  setText('pMemToneladas', `${numero.format(volume)} m³ × ${numero.format(densidade)} t/m³`);
  setText('pToneladas', `${numero.format(toneladas)} t`);

  setText('pQtdCbuq', numero.format(toneladas));
  setText('pPrecoTon', moeda.format(precoTon));
  setText('pValorCbuq', moeda.format(valorCbuq));

  setText('pQtdTransporte', numero.format(qtdTransporte));
  setText('pPrecoKmTon', moeda.format(precoKmTon));
  setText('pValorTransporte', moeda.format(valorTransporte));

  setText('pTotal', moeda.format(total));
});
