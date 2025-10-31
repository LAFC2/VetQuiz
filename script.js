import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://deyozftzqqpiyefqweiy.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRleW96ZnR6cXFwaXllZnF3ZWl5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4NTk5OTgsImV4cCI6MjA3NzQzNTk5OH0.i1d-3O528-PekuTtvuvLDZqrmbtMnBSWXvHcJG_ENbo';

const supabase = createClient(supabaseUrl, supabaseKey);

console.log('Supabase inicializado (ESM):', supabase);

export async function carregarResultados() {
  const { data, error } = await supabase.from('resultados').select('*');
  if (error) return console.error(error);

  document.getElementById('totalParticipantes').textContent = 
    `Total de Participantes: ${data.length}`;

  const acertosPorNivel = {};
  const contagemPorNivel = {};
  data.forEach(item => {
    const nivel = item.nivel || 'Desconhecido';
    const acertos = item.acertos || 0;
    acertosPorNivel[nivel] = (acertosPorNivel[nivel] || 0) + acertos;
    contagemPorNivel[nivel] = (contagemPorNivel[nivel] || 0) + 1;
  });

  const mediaAcertos = Object.keys(acertosPorNivel).map(nivel =>
    (acertosPorNivel[nivel] / contagemPorNivel[nivel]).toFixed(2)
  );

  const categorias = Object.keys(acertosPorNivel);

  const options = {
    chart: { type: 'bar', height: 350 },
    series: [{ name: 'Média de Acertos', data: mediaAcertos }],
    xaxis: { categories },
    yaxis: { title: { text: 'Acertos' } },
    dataLabels: { enabled: true }
  };

  new ApexCharts(document.querySelector("#acertosDificuldade"), options).render();
}
