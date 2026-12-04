const RACES = [
  ["Humano",100,100,100,100,100,100,"Pode lançar Magia de fato (feitiços próprios)"],
  ["Elfo",85,75,75,135,130,100,"Contrato com Espíritos Elementais"],
  ["Anão",125,125,135,55,85,75,"Bônus em Ferraria"],
  ["Meio-Elfo",95,95,95,115,105,95,"Magia fraca + Contrato Elemental fraco (nunca pleno)"],
  ["Gato-kin",85,105,70,70,90,180,"Afinidade com Bestas Espirituais"],
  ["Urso-kin",160,130,140,50,80,40,"Afinidade com Bestas Espirituais"],
  ["Half-Dragon",130,140,120,90,90,30,"Evolução Acelerada (XP mais rápido)"],
  ["Barbarian",160,150,100,10,100,80,"Tatuagens de Alma (1 habilidade fixa grátis ao nascer, sem gastar slot)"],
];

const PILLARS = [
  ["Physique", [
    ["Força Muscular","força física bruta: quanto consegue carregar e quanto dano físico aplica"],
    ["Força Óssea","até onde um corte penetra antes de 'parar no osso'; também reduz fadiga física"],
    ["Visão","alcance dinâmico dos olhos: ver mais longe e melhor no escuro"],
    ["Olfato","rastrear monstros e detectar gases/venenos pelo olfato"],
    ["Taxa de Precisão","coordenação olho-mão: chance de acertar pontos vitais"],
    ["Resistência à Dor (oculto)","quanto consegue continuar lutando mesmo sofrendo ferimentos graves"],
    ["Regeneração Natural","velocidade de cicatrização/recuperação de fraturas sem poções"],
  ]],
  ["Espírito", [
    ["Mana","energia mágica disponível pra ativar habilidades"],
    ["Resistência Mental","resistir a debuffs psicológicos do labirinto (ilusão, alucinação, hipnose, medo)"],
    ["Intuição / Percepção","sexto sentido: pressentir perigo ou algo errado no cenário"],
  ]],
  ["Special Ability", [
    ["Poder de Habilidade (Skill Power)","multiplicador de força de uma habilidade vinda de Essência"],
    ["Afinidade Elemental / Contratos","nível de conexão com elementos ou Bestas Espirituais (raças híbridas/mágicas)"],
  ]],
];

const DEV_STATUS = [
  ["Tela de Título", true, "Fundo preto, poeira caindo, botões Novo/Carregar/Config"],
  ["Criação de Personagem", true, "Nome + 8 raças + perk/status + salvar"],
  ["Save / Load", true, "Cada personagem em JSON próprio, lista com Jogar/Excluir"],
  ["Configurações", true, "Volume música/efeitos + tela cheia, via PlayerPrefs"],
  ["Ficha de Personagem", true, "Raça, status+equipamento, rank, moedas/cristais, essências (equipar/desequipar), inventário, perks raciais e achievements — tudo numa tela com ações de teste"],
  ["Sistema de Essências", true, "Todos os ~38 monstros têm Essência (habilidade+sub-status). Possuir é ilimitado; Equipar é limitado por slot de Level"],
  ["Achievements", true, "LevelSystem (curva de XP) + 3 achievements de teste (1 recorrente, 2 únicos) concedendo XP de verdade"],
  ["Rank de Aventureiro", true, "Derivado do Level (RankSystem), mesma escala dos monstros"],
  ["Economia", true, "Cristais → moedas (venda), via EconomySystem"],
  ["Inventário / Equipamento", true, "Itens com bônus de status, 1 arma + 1 armadura equipadas, via InventorySystem"],
  ["Perks Raciais Mecânicos", true, "Ferraria, Contrato Elemental e Besta Espiritual desbloqueáveis por raça, via RacialAbilitySystem"],
  ["Sistema de Party", true, "Regra solo-vs-party por rank pronta (PartySystem), sem UI ainda — depende de seleção multi-personagem"],
  ["Shell Mobile (viewport+D-pad+abas)", true, "GameplayShellController: câmera em cima, D-pad/Inventário/Status embaixo"],
  ["Cidade jogável", true, "Mapa 16×16 com distritos, 11 NPCs, diálogo, loja, Subterrâneo, entrada do labirinto"],
  ["Labirinto jogável (Andar 1)", true, "Mapa 14×14, encontros aleatórios, tile secreto, saída — Andares 2-5 só têm dados, sem mapa"],
  ["Combate por turno", true, "Atacar/Defender/Habilidade/Fugir, resolvido por d100 + status; vitória dá cristal/XP único/chance de essência; derrota é morte permanente"],
  ["Necessidades (fome/sede/sono/cansaço)", true, "Drenam por passo via NeedsSystem"],
  ["Dormir com risco + Morte Permanente", true, "SleepSystem (traição possível) + DeathSystem (flag isDead definitivo, bloqueia Jogar)"],
  ["Crime / PK / Investigação", true, "CrimeSystem + InvestigationSystem: flag PK, suspeita por venda, prisão, suborno, fuga"],
  ["Relacionamentos (amigo/inimigo/neutro)", true, "RelationshipSystem por afinidade -100..100"],
  ["Profissões, Propriedades, Ensino", true, "ProfessionSystem/PropertySystem/TeachingSystem com testes na Ficha"],
  ["HUD e controles novos", true, "Câmera em tela cheia, setas sem fundo com repetição, teclado, barras de necessidades, nome do lugar"],
  ["Calendário do Labirinto", true, "Portão abre 1 hora por mês, andares fecham em 7/13/18/22/25 dias, expulsão ao fechar, NPCs respeitam"],
  ["Mapa com neblina e nomes", true, "Revela ao andar, salva no personagem, lugares com nome e setor"],
  ["Interiores", true, "14 tipos de construção com sala, escadas e serviços; atendentes são cidadãos reais e conversam"],
  ["Terrenos: construir", true, "Casa, loja e hospedaria; renda diária"],
  ["Agiotas e dívidas", true, "Empréstimo a 0,5% ao dia, avisos, juros, capangas; ajuda de amigos; presentes"],
  ["Modo Log: aposentadoria", true, "365 dias de trabalho depois do Labirinto"],
  ["Proficiência e talento", true, "7 proficiências, talento de nascença, ganho em luta e treino, efeito no acerto e no dano"],
  ["Treino com mestres", true, "Aventureiros e guardas ensinam: custo, qualidade do mestre, uma vez por dia por arma"],
  ["Catálogo de builds", true, "36 builds em 7 classes, com receita por rank (calculada, ainda não exigida pelo jogo)"],
  ["Motor do combate em tabuleiro", true, "Posições, ordens, contornar por velocidade, botão de reação, essências de visão; testado em console"],
  ["Tela do combate em tabuleiro", true, "Escrita e ligada ao Labirinto; compila, ainda não vista no Unity. Só monstros por enquanto"],
  ["Log sem limite de vida", true, "Segue até morrer ou ser executado; aposentadoria é escolha; botão Continuar vida"],
  ["Talentos, proficiência e traços no log", true, "Talentos de nascença, ganho por luta e treino, resistência à dor e outros traços adquiridos"],
  ["Expedições, necessidades e feridas", true, "Começa sempre no andar 1, adaptação de meses por andar, fome, sede, sono, energia, sangramento (herói do log)"],
  ["Poções caras e fracas", true, "Eficácia cai a cada uso, ferida funda continua sangrando, estoque limitado (herói do log)"],
  ["Monstros com características", true, "Matilhas de lobos, armadilhas de goblins, mordida do ghoul, emboscadas (herói do log)"],
  ["Talentos de ofício e atributo", true, "14 talentos novos; Comércio e atributos ligados ao jogo, o resto ainda sem fonte de treino"],
  ["Dificuldade no Labirinto jogável", false, "As regras de expedição, necessidades e poções ainda só valem para o herói do log"],
  ["Equipamento completo com peso", true, "7 peças, 5 materiais, carga, lentidão, aberturas e golpes mirados; esquiva no tabuleiro"],
  ["Magia só para humanos", true, "Classe Espiritualista para os outros povos; atributo Espírito; 8 elementos"],
  ["Vidas civis no log", true, "Ferreiro, comerciante, alquimista, padeiro, taverneiro, guarda e sacerdote, pelo talento"],
  ["31 monstros e essências de variação", true, "Variações elementais (oito elementos) e de jeitos próprios em todos os andares"],
  ["Andares 2-5 do Labirinto", false, "Bestiário existe, mapas ainda não"],
  ["Testado no Editor", false, "Nada foi aberto no Unity ainda: tudo compila com o compilador da Unity e as regras foram simuladas em console"],
  ["Atendentes com rotina", false, "Conversam, mas ficam parados na sala (não seguem a simulação); Loja, Castelo e Prisão sem sala"],
];

const MONSTERS = [
[1,"Mordreth, o Comedor de Almas",9,"Boss",155,155,103,103,103,51,12,18,"Lorde do Andar 1"],
[1,"Goblin Guerreiro",9,"Common",37,37,37,0,18,18,1,2,""],
[1,"Goblin Atirador (raro aqui)",9,"Common",18,18,18,18,18,56,1,2,"Perk: Camuflagem parado + bônus com flechas envenenadas"],
[1,"Slime Comum",9,"Common",64,21,42,0,21,0,1,2,""],
[1,"Múmia",9,"Common",33,33,33,16,33,0,1,2,""],
[1,"Ghoul",9,"Common",33,50,16,0,16,33,1,2,""],
[1,"Esqueleto Rastejante",9,"Common",21,21,42,0,42,21,1,2,""],
[1,"Goblin Minerador",9,"Rift",60,60,60,0,30,30,3,5,"Fenda da Mina de Ferro"],
[1,"Slime Rei",9,"Rift",100,40,60,0,40,0,4,6,"Fenda da Mina de Ferro"],

[2,"Goblin Atirador",8,"Common",35,35,35,35,35,105,2,4,"Essência: Taxa de Precisão + Obsessão"],
[2,"Goblin Espadachim",8,"Common",62,93,62,0,31,31,2,4,""],
[2,"Banshee",8,"Common",31,0,31,93,62,62,2,4,"Imune a dano físico; só persegue/maldiz se for atacada"],
[2,"Ghoul Avançado",8,"Common",84,84,28,0,28,56,2,4,""],
[2,"Esqueleto Avançado",8,"Common",62,62,62,0,62,31,2,4,""],
[2,"Sir Colless, o Decapitado",8,"SubBoss",142,142,94,47,94,94,8,12,"Sub-chefe da Terra dos Mortos"],
[2,"Lobo-Lâmina",8,"Common",31,62,31,0,31,124,2,4,""],
[2,"Rato-Toupeira",9,"Common",42,21,42,0,21,21,1,2,""],
[2,"Tigre Dente-de-Sabre",8,"Common",56,84,28,0,28,84,2,4,""],
[2,"Lobisomem",8,"Common",56,84,56,0,28,56,2,4,""],
[2,"Verme da Areia",9,"Common",56,37,37,0,18,0,1,2,""],
[2,"Sandman",9,"Common",18,18,18,37,37,18,1,2,""],
[2,"Gnomo",9,"Common",18,18,18,37,18,37,1,2,""],
[2,"Golem de Pedra",8,"Common",76,76,101,0,25,0,2,4,""],

[3,"Riorak, o Senhor do Caos",7,"Boss",433,433,289,433,289,144,25,35,"Lorde do Andar 3"],
[3,"Orc Comum",8,"Common",84,84,56,0,28,28,2,4,""],
[3,"Herói Orc",7,"Common",112,150,112,0,37,37,4,7,"Elite da Colônia Orc"],
[3,"Carnívaro",7,"Common",90,135,90,45,45,45,4,7,"Caça quem fica parado sob o Olho da Bruxa"],
[3,"Dríade",7,"Common",45,45,45,135,90,90,4,7,""],
[3,"Cavaleiro de Osso",7,"Common",90,135,135,0,45,45,4,7,""],
[3,"Mimic",7,"Common",100,100,200,0,50,0,4,7,"Disfarça-se de baú"],

[4,"Yeti",6,"Common",177,177,177,0,59,59,7,12,""],
[4,"Espírito Elemental de Gelo",6,"Common",59,59,59,177,177,118,7,12,""],
[4,"Lumis",7,"Common",50,50,50,100,100,100,4,7,"Criatura mística"],
[4,"Golem de Gelo",6,"Common",177,177,236,0,59,0,7,12,""],
[4,"Lobo Invernal",7,"Common",100,100,50,0,50,150,4,7,""],
[4,"Espíritos Antigos",6,"Rift",173,173,86,260,260,86,12,20,""],
[4,"Fera Glacial Ancestral",6,"Rift",240,240,160,160,160,80,12,20,"Pode ser contratada por Elfo/Meio-Elfo"],

[5,"Conde Vharrow, o Duque Vampiro",5,"Boss",810,810,540,810,540,540,40,60,"Boss notável do Andar 5"],
[5,"Drake",6,"Common",118,177,118,59,59,118,7,12,""],
[5,"Cão do Inferno",6,"Common",118,177,59,59,59,177,7,12,""],
[5,"Salamandra de Fogo",6,"Common",130,130,65,195,65,65,7,12,""],
[5,"Cavaleiro da Morte",5,"Common",192,257,192,64,128,64,12,20,""],
[5,"Red Eye",6,"Common",65,130,65,195,65,130,7,12,""],
[5,"Minotauro",5,"Common",225,300,225,0,75,75,12,20,"Guarda da Torre"],
[5,"Gárgula de Pedra",6,"Common",130,130,260,0,130,0,7,12,"Guarda da Torre"],
[5,"Guardião Celestial",5,"Common",128,128,192,192,192,64,12,20,"Guarda da Torre"],
];

const FLOOR_INFO = {
  1:["Cemitério de Khelgard","Rank 9"],
  2:["Planície e Floresta dos Goblins","Rank 9–8"],
  3:["Caminho do Peregrino","Rank 8–7"],
  4:["Labirinto do Gelo","Rank 7–6"],
  5:["A Grande Torre","Rank 6–5"],
};

function rankBadge(r){ return `<span class="badge r${r}">R${r}</span>`; }

document.getElementById("races-body").innerHTML = RACES.map(r => `
  <tr>
    <td class="name"><b>${r[0]}</b></td>
    <td class="mono">${r[1]}</td><td class="mono">${r[2]}</td><td class="mono">${r[3]}</td>
    <td class="mono">${r[4]}</td><td class="mono">${r[5]}</td><td class="mono">${r[6]}</td>
    <td class="notes">${r[7]}</td>
  </tr>`).join("");

document.getElementById("pillars-grid").innerHTML = PILLARS.map(p => `
  <div class="card"><h3>${p[0]}</h3><ul>${p[1].map(s=>`<li><b>${s[0]}</b> — ${s[1]}</li>`).join("")}</ul></div>
`).join("");

(document.getElementById("dev-grid") || {}).innerHTML = DEV_STATUS.map(d => `
  <div class="card">
    <h3>${d[0]} <span class="pill ${d[1]?'done':'pending'}" style="margin-left:6px">${d[1]?'Feito':'Pendente'}</span></h3>
    <p style="margin:0;color:var(--fg-dim);font-size:.85rem">${d[2]}</p>
  </div>
`).join("");

(document.getElementById("dev-pills") || {}).innerHTML = DEV_STATUS.map(d =>
  `<span class="pill ${d[1]?'done':'pending'}">${d[0]}</span>`).join("");

const byFloor = {};
MONSTERS.forEach(m => { (byFloor[m[0]] ||= []).push(m); });

document.getElementById("bestiary-body").innerHTML = Object.keys(byFloor).sort((a,b)=>a-b).map(floor => {
  const info = FLOOR_INFO[floor];
  const rows = byFloor[floor].map(m => {
    const [,name,rank,cat,hp,str,def,mag,res,spd,cmin,cmax,notes] = m;
    return `<tr>
      <td class="name">${name}</td>
      <td>${rankBadge(rank)}</td>
      <td class="cat ${cat}">${cat}</td>
      <td class="mono">${hp}</td><td class="mono">${str}</td><td class="mono">${def}</td>
      <td class="mono">${mag}</td><td class="mono">${res}</td><td class="mono">${spd}</td>
      <td class="mono">${cmin}-${cmax}</td>
      <td class="notes">${notes}</td>
    </tr>`;
  }).join("");
  return `
    <div class="floor-banner"><h3>Andar ${floor} — ${info[0]}</h3><span class="range">${info[1]}</span></div>
    <div class="table-wrap"><table>
      <thead><tr><th>Nome</th><th>Rank</th><th>Categoria</th><th>HP</th><th>STR</th><th>DEF</th><th>MAG</th><th>RES</th><th>SPD</th><th>Cristais</th><th>Notas</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>`;
}).join("");


(function(){
  var input=document.getElementById('kwfilter'),items=[].slice.call(document.querySelectorAll('#kwtopics .topic')),count=document.getElementById('kwcount'),total=items.length;
  input.addEventListener('input',function(){
    var q=input.value.trim().toLowerCase(),shown=0;
    items.forEach(function(el){var hit=!q||el.getAttribute('data-search').indexOf(q)>-1;el.hidden=!hit;if(hit)shown++;});
    count.textContent=q?shown+' de '+total+' assuntos.':total+' assuntos.';
  });
})();

const WIKI = {"cats": {"comecar": {"name": "Começar", "sections": [["lore", "Lore: a história do mundo"], ["tutorial-geral", "Como jogar: do primeiro dia ao primeiro mês"], ["tutorial-racas", "Jogando com cada raça"], ["tutorial-classes", "Jogando com cada classe"], ["tutorial-matriz", "Todos os caminhos: raça x classe"], ["tutorial-receitas", "A receita de cada classe: itens, essências e treino"], ["gameloop", "Como Jogar Agora"]]}, "personagem": {"name": "Personagem", "sections": [["races", "Raças"], ["perks-racas", "Perks de cada raça"], ["linhas-raciais", "Linhas raciais: contratos, tatuagens e caminhos"], ["linhas-inspiracoes", "Inspirações das linhas"], ["personagem2", "Linhas raciais: regras novas"], ["pillars", "Os 3 Pilares de Status"], ["substats-open", "Sub-status abertos (via essência)"], ["damage-model", "Filosofia de Dano: Corte, Osso e Sangramento"], ["leveling", "Leveling &amp; XP"], ["rank", "Sistema de Rank &amp; Power Budget"], ["aptidoes", "Talentos de ofício e de atributo"], ["proficiencia", "Proficiência e talento"], ["treinos", "Treinos: corpo e mente, um pouco por dia"], ["builds", "Builds por classe"], ["espiritos", "Magia só para humanos, espíritos para os outros"], ["needs", "Necessidades &amp; Sono"], ["expedicoes", "Expedições, necessidades, feridas e poções"], ["progression", "Sistemas do Jogador"]]}, "combate": {"name": "Combate e magia", "sections": [["combat", "Labirinto &amp; Combate"], ["tabuleiro", "Combate em tabuleiro"], ["proposta", "Combate por zonas, ofícios e minigames"], ["combate2", "Combate: golpes, esquiva, leitura e aliados"], ["ritmo", "Ritmo e leitura da batalha"], ["variacoes", "Monstros e essências por andar"], ["magias", "Lista de magias"], ["cura-magia", "Cura, poção, cajado, magia e mana"], ["status-elementais", "Status elementais"], ["habilidades-elemento", "Habilidades de elemento"], ["dificuldade", "Dificuldade: povos a 75%, monstros +15%"], ["bestiary", "Bestiário — Andares 1 a 5"]]}, "itens": {"name": "Itens e equipamento", "sections": [["conteudo", "Conteúdo do jogo, em números"], ["itens-numerados", "Itens numerados: os especiais"], ["essencias", "Essências: lista completa"], ["itens-comuns", "Itens comuns"], ["pecas-monstros", "Peças de monstros (drops)"], ["equipamento", "Equipamento completo, peso e pontos fracos"], ["itens2", "Mochila, equipamento e drops"], ["livros-secretos", "Livros de habilidade secreta: qual livro dá o quê"]]}, "oficios": {"name": "Ofícios e comércio", "sections": [["oficios", "Ofícios: como jogar de ferreiro e dos outros"], ["oficios2", "Metais, ligas, ateliês e lojas"], ["comerciante", "O comerciante: certificado e revenda"], ["precos", "Preços médios e a economia do reino"], ["economia2", "Economia revisada"], ["agiota", "Agiotas e dívidas"]]}, "labirinto": {"name": "Labirinto", "sections": [["lab2", "Labirinto: caverna, luz, ruptura e grupo"], ["labirinto-vivo", "Labirinto vivo: conversa, grupo, morte e combate"], ["grupo-divisao", "Grupo: divisão de cristais, itens e essências"], ["calendario", "Calendário e relógios"], ["mapa-papel", "Mapa mental, papel e tinta"], ["habilidades-campo", "Habilidades de campo"], ["comercio-npc", "Comércio no Labirinto: sem mercado"], ["log2", "Modo Log: perigo e aposentadoria"]]}, "cidade": {"name": "Cidade e pessoas", "sections": [["city", "Cidade &amp; Distritos"], ["mundo-vivo", "O mundo vivo: 1000 pessoas, casas e o seu save"], ["cidade2", "Cidade: lugares, horários e pessoas"], ["quartos", "Taverna e hospedaria: alugar um quarto"], ["mestres", "Conversar e aprender com quem atende"], ["interiores", "Mapa, interiores e terrenos"], ["palavras", "Palavras-chave e respostas"], ["social", "Amizade, presentes e ajuda"], ["vidas-civis", "Vidas além da aventura"], ["livelihood", "Profissões &amp; Propriedades"], ["crime", "Crime, PK &amp; Investigação"]]}, "interface": {"name": "Interface", "sections": [["tela-deitada", "Jogo deitado: telas e controles"], ["ui", "Telas, caixas e botões"], ["controles", "Tamanho dos controles"], ["audio", "Som e música"]]}}};
const secEls = Array.from(document.querySelectorAll('main > section[data-cat]'));
const homeEl = document.getElementById('home'), bar = document.getElementById('catbar'), chips = document.getElementById('chips');
let curCat = 'home', curSec = '';
function show(cat, sid, push) {
  curCat = cat; curSec = sid || '';
  const isHome = cat === 'home';
  homeEl.hidden = !isHome; bar.hidden = isHome;
  secEls.forEach(s => { s.hidden = isHome ? s.dataset.cat !== 'home' : (s.dataset.cat !== cat || (curSec && s.id !== curSec)); });
  const foot = document.querySelector('main > footer'); if (foot) foot.hidden = !isHome;
  if (!isHome) {
    const c = WIKI.cats[cat];
    document.getElementById('cname').textContent = c.name;
    chips.innerHTML = '';
    const mk = (label, id) => { const b = document.createElement('button'); b.textContent = label; if ((id || '') === curSec) b.className = 'on'; b.onclick = () => show(cat, id, true); chips.appendChild(b); };
    mk('Tudo', '');
    c.sections.forEach(([id, t]) => mk(t, id));
  }
  if (push) history.pushState(null, '', isHome ? '#' : '#' + cat + (curSec ? '/' + curSec : ''));
  window.scrollTo(0, 0);
  setTimeout(fitTables, 50);
}
document.querySelectorAll('.tile').forEach(t => t.onclick = () => show(t.dataset.go, '', true));
document.getElementById('backBtn').onclick = () => show('home', '', true);
function fromHash() {
  const h = location.hash.slice(1);
  if (!h) return show('home', '', false);
  const [c, s] = h.split('/');
  if (WIKI.cats[c]) return show(c, s || '', false);
  const hit = Object.keys(WIKI.cats).find(k => WIKI.cats[k].sections.some(x => x[0] === h));   // an old link to a section
  if (hit) return show(hit, h, false);
  show('home', '', false);
}
const drawer = document.getElementById('drawer'), scrim = document.getElementById('scrim'), menuBtn = document.getElementById('menuBtn');
function toggleDrawer(on) { drawer.classList.toggle('open', on); scrim.classList.toggle('open', on); }
(function buildDrawer() {
  const home = document.createElement('button'); home.className = 'dhome'; home.textContent = 'Início (todas as categorias)'; home.onclick = () => { show('home', '', true); toggleDrawer(false); }; drawer.appendChild(home);
  Object.keys(WIKI.cats).forEach(cid => {
    const c = WIKI.cats[cid];
    const h = document.createElement('button'); h.className = 'dcat'; h.textContent = c.name; h.onclick = () => { show(cid, '', true); toggleDrawer(false); }; drawer.appendChild(h);
    c.sections.forEach(([id, t]) => { const b = document.createElement('button'); b.className = 'dsec'; b.textContent = t; b.onclick = () => { show(cid, id, true); toggleDrawer(false); }; drawer.appendChild(b); });
  });
})();
menuBtn.onclick = () => toggleDrawer(!drawer.classList.contains('open'));
scrim.onclick = () => toggleDrawer(false);
addEventListener('keydown', e => { if (e.key === 'Escape') toggleDrawer(false); });
addEventListener('popstate', fromHash);

// ---- search the whole codex (hidden sections included), jump to the page and mark the words
const sinput = document.getElementById('sinput'), sres = document.getElementById('sres'), sclear = document.getElementById('sclear');
const fold = t => t.split('').map(c => { const d = c.normalize('NFD'); return d.length ? d.charAt(0) : c; }).join('').toLowerCase();
const secTitle = {}; Object.keys(WIKI.cats).forEach(cid => WIKI.cats[cid].sections.forEach(([id, t]) => { secTitle[id] = [cid, t]; }));
let sdocs = null;
function buildIndex() {
  sdocs = secEls.filter(el => secTitle[el.id]).map(el => { const txt = el.textContent.replace(/\s+/g, ' ').trim(); return { id: el.id, cat: secTitle[el.id][0], title: secTitle[el.id][1], txt: txt, f: fold(txt), ft: fold(secTitle[el.id][1]) }; });
}
function clearMarks() {
  document.querySelectorAll('mark.sh').forEach(m => { const p = m.parentNode; p.replaceChild(document.createTextNode(m.textContent), m); p.normalize(); });
}
function markTerms(root, terms) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentNode && !/^(SCRIPT|STYLE|MARK)$/.test(n.parentNode.nodeName) && n.nodeValue.trim()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  let first = null;
  nodes.forEach(n => {
    const f = fold(n.nodeValue); const hits = [];
    terms.forEach(t => { let i = f.indexOf(t); while (i >= 0) { hits.push([i, i + t.length]); i = f.indexOf(t, i + t.length); } });
    if (!hits.length) return;
    hits.sort((x, y) => x[0] - y[0]);
    const merged = []; hits.forEach(h => { const l = merged[merged.length - 1]; if (l && h[0] <= l[1]) l[1] = Math.max(l[1], h[1]); else merged.push(h.slice()); });
    const frag = document.createDocumentFragment(); let pos = 0;
    merged.forEach(([x, y]) => { if (x > pos) frag.appendChild(document.createTextNode(n.nodeValue.slice(pos, x))); const m = document.createElement('mark'); m.className = 'sh'; m.textContent = n.nodeValue.slice(x, y); frag.appendChild(m); if (!first) first = m; pos = y; });
    if (pos < n.nodeValue.length) frag.appendChild(document.createTextNode(n.nodeValue.slice(pos)));
    n.parentNode.replaceChild(frag, n);
  });
  return first;
}
function runSearch() {
  const q = fold(sinput.value.trim()); sclear.style.display = sinput.value ? 'block' : 'none';
  sres.innerHTML = '';
  if (q.length < 2) { sres.style.display = 'none'; return; }
  if (!sdocs) buildIndex();
  const terms = q.split(/\s+/).filter(t => t.length > 0);
  const found = [];
  sdocs.forEach(d => {
    if (!terms.every(t => d.f.indexOf(t) >= 0)) return;
    let score = 0; terms.forEach(t => { if (d.ft.indexOf(t) >= 0) score += 20; let i = d.f.indexOf(t), c = 0; while (i >= 0 && c < 50) { c++; i = d.f.indexOf(t, i + t.length); } score += c; });
    found.push([score, d]);
  });
  found.sort((x, y) => y[0] - x[0]);
  sres.style.display = 'block';
  if (!found.length) { const n = document.createElement('div'); n.className = 'none'; n.textContent = 'Nada encontrado para "' + sinput.value.trim() + '".'; sres.appendChild(n); return; }
  found.slice(0, 40).forEach(([sc, d]) => {
    const i = Math.max(0, d.f.indexOf(terms[0])); const from = Math.max(0, i - 50);
    const b = document.createElement('button'); b.className = 'r';
    const c = document.createElement('div'); c.className = 'rc'; c.textContent = WIKI.cats[d.cat].name;
    const t = document.createElement('div'); t.className = 'rt'; t.textContent = d.title;
    const sn = document.createElement('div'); sn.className = 'rs'; sn.textContent = (from > 0 ? '… ' : '') + d.txt.slice(from, from + 150) + ' …';
    b.appendChild(c); b.appendChild(t); b.appendChild(sn);
    b.onclick = () => { sres.style.display = 'none'; show(d.cat, d.id, true); clearMarks(); const m = markTerms(document.getElementById(d.id), terms); if (m) setTimeout(() => m.scrollIntoView({ block: 'center' }), 80); };
    sres.appendChild(b);
  });
}
let stimer = 0;
sinput.addEventListener('input', () => { clearTimeout(stimer); stimer = setTimeout(runSearch, 150); });
sinput.addEventListener('keydown', e => { if (e.key === 'Enter') { const f = sres.querySelector('.r'); if (f) f.click(); } if (e.key === 'Escape') { sres.style.display = 'none'; sinput.blur(); } });
sinput.addEventListener('focus', () => { if (sinput.value.trim().length >= 2) runSearch(); });
sclear.onclick = () => { sinput.value = ''; clearMarks(); runSearch(); sinput.focus(); };
document.addEventListener('click', e => { if (!e.target.closest('#sbox') && !e.target.closest('#sres')) sres.style.display = 'none'; });
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); sinput.focus(); sinput.select(); } });
fromHash();

// Tables wider than the column: on screens wide enough, let the text wrap instead of scrolling sideways.
function fitTables() {
  if (window.innerWidth < 700) return;
  document.querySelectorAll('.table-wrap').forEach(w => {
    if (w.scrollWidth > w.clientWidth + 2) { const t = w.querySelector('table'); if (t) { t.classList.add('wraptable'); t.style.minWidth = '0'; } }
  });
}
fitTables(); setTimeout(fitTables, 600); addEventListener('load', fitTables); addEventListener('resize', fitTables);
