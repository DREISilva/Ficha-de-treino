/* Crônicas da Jornada: tarefas, classes, inventário e progressão v6. */
const JOURNEY_MAX_LEVEL = 150;
const OLD_CAMPAIGN_MAX_XP = 5650;
const NEW_CAMPAIGN_MAX_XP = 9625;
const raceNames = { human:"Humano", elf:"Elfo", dwarf:"Anão", orc:"Orc" };
const classesV6 = {
  mage:{name:"Mago", icon:"✦", weapon:"Cajado", weaponCol:2, skillCol:0, color:"violet"},
  archer:{name:"Arqueiro", icon:"➶", weapon:"Arco e flecha", weaponCol:1, skillCol:1, color:"green"},
  warrior:{name:"Guerreiro", icon:"⚔", weapon:"Espada", weaponCol:0, skillCol:2, color:"red"},
  thief:{name:"Ladrão", icon:"◈", weapon:"Adaga", weaponCol:3, skillCol:3, color:"teal"}
};
const skillNamesV6 = {
  mage:["Raio Arcano","Cúpula Astral","Chuva de Meteoros"],
  archer:["Flecha Perfurante","Chuva de Flechas","Tiro Celestial"],
  warrior:["Impacto de Escudo","Ruptura Sísmica","Muralha Heroica"],
  thief:["Passo Sombrio","Lâmina Venenosa","Dança das Adagas"]
};
const bossMilestones = [50,100,150];
const bossRoster = [
  {level:50,name:"Guardião Esqueleto",kind:"skeleton-guard",iconCol:1,iconRow:3,skills:["Corte de Ossos","Bloqueio Implacável","Muralha Óssea"]},
  {level:100,name:"Arqueiro Esqueleto",kind:"skeleton-archer",iconCol:2,iconRow:3,skills:["Flecha Serrilhada","Chuva de Ossos","Disparo Espectral"]},
  {level:150,name:"Dragão das Brasas",kind:"ember-dragon",iconCol:3,iconRow:3,skills:["Mordida Incandescente","Sopro de Brasas","Tempestade de Fogo"]}
];
let selectedAgendaDate = localDate();
let editingTaskId = null;

function migrateExpansionState(){
  data.tasks = Array.isArray(data.tasks) ? data.tasks : [];
  data.version = 3;
  data.rpg = data.rpg || {character:null,xp:0,claimedMissions:[]};
  const rpg = data.rpg;
  rpg.xp = Math.max(0,Number(rpg.xp)||0);
  if (rpg.progressionVersion !== 1){
    const oldXp = rpg.xp;
    rpg.legacyXp = oldXp;
    rpg.xp = Math.round(Math.min(oldXp / OLD_CAMPAIGN_MAX_XP,1) * NEW_CAMPAIGN_MAX_XP);
    rpg.progressionVersion = 1;
  }
  rpg.coins = Math.max(0,Number(rpg.coins)||0);
  rpg.inventory = Array.isArray(rpg.inventory) ? rpg.inventory : [];
  rpg.bossesDefeated = Array.isArray(rpg.bossesDefeated) ? rpg.bossesDefeated : [];
  rpg.bossDamage = Math.min(100,Math.max(0,Number(rpg.bossDamage)||0));
  if (rpg.character){
    const character = rpg.character;
    const oldClassMap = {explorer:"thief",alchemist:"mage",guardian:"warrior",scout:"thief"};
    character.classId = oldClassMap[character.classId] || (classesV6[character.classId] ? character.classId : "mage");
    character.sex = character.sex === "man" ? "man" : "woman";
    character.race = raceNames[character.race] ? character.race : "human";
    if (!rpg.inventory.some(item=>item.id==="starter-weapon")){
      rpg.inventory.unshift({id:"starter-weapon",name:classesV6[character.classId].weapon,kind:"weapon",classId:character.classId,level:1});
    }
  }
}

function xpToNextLevel(level){return Math.round(35 + .4 * (level - 1));}
levelInfo = function(xp){
  let remaining=Math.max(0,Number(xp)||0),level=1;
  while(level<JOURNEY_MAX_LEVEL && remaining>=xpToNextLevel(level)){remaining-=xpToNextLevel(level);level++;}
  const needed=level<JOURNEY_MAX_LEVEL?xpToNextLevel(level):0;
  return {level,into:level<JOURNEY_MAX_LEVEL?remaining:0,needed,percent:level===JOURNEY_MAX_LEVEL?100:Math.min(100,Math.round(remaining/needed*100)),maxed:level===JOURNEY_MAX_LEVEL};
};

function spriteClass(kind,col,row){return `sprite sprite-${kind} sprite-x${col} sprite-y${row}`;}
function avatarMarkup(character,extra=""){
  const race=character?.race||"human",sex=character?.sex||"woman";
  const col={human:0,elf:1,dwarf:2,orc:3}[race]??0,row=sex==="woman"?1:0;
  return `<span class="${spriteClass("portrait",col,row)} ${extra}" role="img" aria-label="${escapeHtml(raceNames[race]||"Humano")}, ${sex==="woman"?"mulher":"homem"}"></span>`;
}
function iconMarkup(col,row,extra=""){return `<span class="${spriteClass("item",col,row)} ${extra}" aria-hidden="true"></span>`;}
function skillMarkup(col,row,extra=""){return `<span class="${spriteClass("skill",col,row)} ${extra}" aria-hidden="true"></span>`;}
function currentClass(){return classesV6[data.rpg?.character?.classId]||classesV6.mage;}
function currentLevel(){return levelInfo(data.rpg?.xp||0).level;}
function nextBoss(){return bossRoster.find(boss=>!data.rpg.bossesDefeated.includes(boss.level))||null;}
function avatarName(){const c=data.rpg?.character;return c?`${escapeHtml(c.name)} · Nível ${currentLevel()}`:"Sua jornada começa aqui";}

renderRpgTeaser = function(){
  const character=data.rpg?.character;
  if(!character)return `<button class="journey-teaser" type="button" data-action="go-journey"><span class="teaser-emblem">✦</span><span class="teaser-copy"><strong>Sua jornada começa aqui</strong><small>Crie seu personagem e conquiste XP com tarefas e treinos</small></span><span class="teaser-arrow">›</span></button>`;
  const info=levelInfo(data.rpg.xp);
  return `<button class="journey-teaser journey-teaser-active" type="button" data-action="go-journey">${avatarMarkup(character,"teaser-avatar-sprite")}<span class="teaser-copy"><strong>${avatarName()}</strong><small>${data.rpg.xp} XP · ${data.rpg.coins} moedas</small></span><span class="teaser-arrow">›</span></button>`;
};

function renderRacePicker(race,sex){
  return Object.entries(raceNames).map(([id,name])=>`<label class="race-option"><input type="radio" name="heroRace" value="${id}" ${id===race?"checked":""}><span class="race-card">${avatarMarkup({race:id,sex},`race-preview race-${id}`)}<strong>${name}</strong><small>${({human:"Versatilidade",elf:"Agilidade",dwarf:"Resistência",orc:"Determinação"})[id]}</small></span></label>`).join("");
}
function renderClassPicker(classId){
  return Object.entries(classesV6).map(([id,item])=>`<label class="class-option"><input type="radio" name="heroClass" value="${id}" ${id===classId?"checked":""}><span class="class-card"><span class="class-icon">${item.icon}</span><strong>${item.name}</strong><small>Arma: ${item.weapon}</small></span></label>`).join("");
}
function renderSkillCards(classId,level){
  const cls=classesV6[classId]||classesV6.mage;
  return skillNamesV6[classId].map((name,index)=>{
    const unlock=[50,100,150][index],unlocked=level>=unlock;
    return `<article class="skill-card ${unlocked?"skill-unlocked":"skill-locked"}">${skillMarkup(cls.skillCol,index)}<span><strong>${name}</strong><small>${unlocked?"Desbloqueada":`Desbloqueia no nível ${unlock}`}</small></span></article>`;
  }).join("");
}
function raceDescription(race){return ({human:"Adaptável e criativo",elf:"Olhar atento e passos leves",dwarf:"Firmeza e tradição",orc:"Coragem e força de vontade"})[race]||"Aventureiro";}
function renderMiniBoss(){
  const info=levelInfo(data.rpg.xp),boss=nextBoss();
  if(!boss)return `<section class="boss-panel boss-complete"><span class="eyebrow">BESTIÁRIO</span><h2>Campanha dos mini chefes concluída</h2><p>As três grandes ameaças foram derrotadas.</p></section>`;
  const unlocked=info.level>=boss.level;
  const enemyLevel=info.level;
  const unlockedEnemySkills=[50,100,150].filter(level=>enemyLevel>=level);
  return `<section class="boss-panel ${unlocked?"boss-active":"boss-locked"}"><div class="boss-heading">${iconMarkup(boss.iconCol,boss.iconRow,"boss-sprite")}<div><span class="eyebrow">${unlocked?"MINI CHEFE ATIVO":"PRÓXIMO MARCO"}</span><h2>${boss.name}</h2><p>${unlocked?`Nível do inimigo: ${enemyLevel}`:`Desbloqueia no nível ${boss.level}`}</p></div></div>${unlocked?`<div class="boss-hp-row"><span>Resistência</span><strong>${100-data.rpg.bossDamage}%</strong></div><div class="boss-hp"><span style="width:${100-data.rpg.bossDamage}%"></span></div><p>Conclua tarefas ou treinos para avançar o combate. Pausas não causam dano ao seu personagem.</p>`:`<div class="boss-hp"><span style="width:${Math.min(100,Math.round(info.level/boss.level*100))}%"></span></div><p>O inimigo acompanha seu nível e desbloqueia habilidades nos níveis 50, 100 e 150.</p>`}<div class="enemy-skills">${boss.skills.map((skill,index)=>`<span class="${enemyLevel>=[50,100,150][index]?"enemy-skill-ready":"enemy-skill-locked"}">N${[50,100,150][index]} · ${skill}</span>`).join("")}</div></section>`;
}
renderJourney = function(){
  currentWorkoutId=null;currentView="journey";editMode=false;mainNav.classList.remove("hidden");
  const character=data.rpg.character;
  if(!character||rpgEditMode){
    const edit=!!character,sex=character?.sex||"woman",race=character?.race||"human",classId=character?.classId||"mage";
    appView.innerHTML=`<section class="journey-intro"><div class="eyebrow">${edit?"SUA FICHA DE AVENTURA":"SUA CAMPANHA COMEÇA AGORA"}</div><h1>${edit?"Personalize seu personagem":"Crie seu personagem"}</h1><p>Escolha nome, gênero, raça e classe. A raça define a aparência; a classe define arma e habilidades.</p></section>${edit?`<button class="back-button" type="button" data-action="cancel-character-edit">← Voltar à jornada</button>`:""}<form class="character-form" id="characterForm"><label class="field-label">Nome do personagem<input name="characterName" maxlength="24" required placeholder="Ex.: Davi, o Incansável" value="${escapeHtml(character?.name||"")}"></label><fieldset class="sex-picker"><legend>Personagem</legend><div class="sex-options"><label><input type="radio" name="heroSex" value="woman" ${sex==="woman"?"checked":""}><span>♀ Mulher</span></label><label><input type="radio" name="heroSex" value="man" ${sex==="man"?"checked":""}><span>♂ Homem</span></label></div></fieldset><fieldset class="race-picker"><legend>Escolha uma raça</legend><div class="race-options">${renderRacePicker(race,sex)}</div><p class="race-lore" data-race-lore>${raceDescription(race)}</p></fieldset><fieldset class="class-picker"><legend>Escolha uma classe</legend><div class="class-options class-options-four">${renderClassPicker(classId)}</div></fieldset><button class="button journey-create" type="submit">${edit?"Salvar personagem":"Criar personagem"}</button><p class="local-note">Seus dados ficam neste aparelho. Exporte um backup com frequência.</p></form>`;
    return;
  }
  const info=levelInfo(data.rpg.xp),cls=classesV6[character.classId]||classesV6.mage,race=raceNames[character.race]||"Humano";
  appView.innerHTML=`<section class="hero-panel"><div class="hero-topline"><span class="eyebrow">SUA JORNADA · ${cls.icon} ${cls.name.toUpperCase()}</span><button class="hero-edit" type="button" data-action="edit-character">Editar</button></div><div class="hero-character">${avatarMarkup(character,"hero-avatar-sprite")}<div><h1>${escapeHtml(character.name)}</h1><p>${race} · ${character.sex==="woman"?"Mulher":"Homem"} · ${cls.name}</p></div></div><div class="xp-row"><span>Nível ${info.level} de 150</span><strong>${data.rpg.xp} XP</strong></div><div class="xp-track"><span style="width:${info.percent}%"></span></div><small class="xp-caption">${info.maxed?"Nível máximo alcançado":`${info.into}/${info.needed} XP · ${info.needed-info.into} XP para o próximo nível`}</small><div class="coin-chip">◈ ${data.rpg.coins} moedas</div></section><div class="journey-rules"><span>⚑</span><p>Cada exercício concluído concede <strong>5 XP e 1 moeda</strong>. Encerrar a sessão apenas salva o histórico.</p></div>${renderMiniBoss()}<section class="panel-section"><div class="section-heading"><div><h2>Habilidades de ${cls.name}</h2><span class="muted">Uma nova habilidade a cada marco de classe</span></div></div><div class="skill-grid">${renderSkillCards(character.classId,info.level)}</div></section><section class="panel-section"><div class="section-heading"><div><h2>Bestiário</h2><span class="muted">Os inimigos também evoluem e aprendem técnicas</span></div></div><div class="bestiary-grid">${bossRoster.map(enemy=>`<article class="enemy-card">${iconMarkup(enemy.iconCol,enemy.iconRow,"enemy-sprite")}<strong>${enemy.name}</strong><small>Nível ${info.level} · ${enemy.skills.filter((_,i)=>info.level>=[50,100,150][i]).length} de 3 habilidades</small></article>`).join("")}</div></section><p class="local-note">A campanha não tem prazo e não retira XP por descanso.</p>`;
};

function taskOccurrence(task,date){return Array.isArray(task.completedDates)&&task.completedDates.includes(date);}
function taskVisible(task,date){
  if(task.type==="habit")return true;
  if(task.type==="daily"){
    const weekday=new Date(`${date}T12:00:00`).getDay();
    return !Array.isArray(task.days)||task.days.length===0||task.days.includes(weekday);
  }
  return !task.completedAt&&(!task.dueDate||task.dueDate<=date);
}
function taskReward(task){return ({easy:{xp:5,coins:1,damage:8},medium:{xp:10,coins:2,damage:14},hard:{xp:15,coins:3,damage:20}})[task.difficulty]||{xp:10,coins:2,damage:14};}
function damageBoss(amount){
  const boss=nextBoss();if(!boss||currentLevel()<boss.level)return null;
  data.rpg.bossDamage=Math.min(100,data.rpg.bossDamage+amount);
  if(data.rpg.bossDamage<100)return null;
  data.rpg.bossesDefeated.push(boss.level);data.rpg.bossDamage=0;
  const character=data.rpg.character,cls=classesV6[character?.classId]||classesV6.mage;
  data.rpg.xp+=50;data.rpg.coins+=20;
  const lootNames={mage:"Foco das Estrelas",archer:"Aljava do Vigia",warrior:"Broquel da Aurora",thief:"Manto do Véu"};
  data.rpg.inventory.push({id:`boss-reward-${boss.level}`,name:lootNames[character?.classId]||"Relíquia da Jornada",kind:"relic",classId:character?.classId||"mage",level:boss.level});
  return `Mini chefe derrotado! ${cls.name}: ganhou ${lootNames[character?.classId]||"uma relíquia"}, 50 XP e 20 moedas.`;
}
function awardActivity(xp,coins,damage){
  const before=levelInfo(data.rpg.xp).level;
  data.rpg.xp+=xp;data.rpg.coins+=coins;
  const bossMessage=damageBoss(damage);
  const after=levelInfo(data.rpg.xp).level;
  return {before,after,bossMessage};
}
awardJourneyXp = function(session){
  const character=data.rpg?.character;if(!character||session.rpgAwarded)return null;
  session.rpgAwarded=true;
  const reward=awardActivity(20,3,20);
  return {earned:20,oldLevel:reward.before,newLevel:reward.after,unlocked:reward.bossMessage?[reward.bossMessage]:[]};
};

function renderTaskCard(task,date){
  const done=task.type==="todo"?!!task.completedAt:taskOccurrence(task,date);
  const rewards=taskReward(task),typeLabel=task.type==="todo"?"Avulsa":task.type==="daily"?"Recorrente":"Hábito";
  return `<article class="task-card ${done?"task-done":""}"><div class="task-check">${done?"✓":({easy:"·",medium:"◆",hard:"★"})[task.difficulty]}</div><div class="task-body"><div class="task-title-row"><strong>${escapeHtml(task.title)}</strong><span class="task-difficulty">${typeLabel}</span></div>${task.notes?`<p>${escapeHtml(task.notes)}</p>`:""}<small>+${rewards.xp} XP · +${rewards.coins} moeda${rewards.coins===1?"":"s"}</small></div><div class="task-actions">${done?`<span class="task-complete-label">Concluída</span>`:`<button class="button button-small" data-action="complete-task" data-task="${escapeHtml(task.id)}" data-date="${date}" type="button">Concluir</button>`}<button class="task-edit" data-action="edit-task" data-task="${escapeHtml(task.id)}" type="button" aria-label="Editar ${escapeHtml(task.title)}">✎</button><button class="task-delete" data-action="delete-task" data-task="${escapeHtml(task.id)}" type="button" aria-label="Excluir ${escapeHtml(task.title)}">⌫</button></div></article>`;
}
function renderAgenda(){
  currentWorkoutId=null;currentView="agenda";mainNav.classList.remove("hidden");
  const date=selectedAgendaDate,tasks=data.tasks||[];
  const visible=tasks.filter(task=>taskVisible(task,date)).sort((a,b)=>({hard:0,medium:1,easy:2}[a.difficulty]-({hard:0,medium:1,easy:2}[b.difficulty])));
  const done=visible.filter(task=>task.type==="todo"?!!task.completedAt:taskOccurrence(task,date));
  const pending=visible.filter(task=>!done.includes(task));
  appView.innerHTML=`<span class="eyebrow page-eyebrow">PLANEJAMENTO DA JORNADA</span><h1>Agenda de missões</h1><p class="subheading">Organize tarefas, hábitos e treinos no seu ritmo.</p><section class="agenda-date-card"><button type="button" class="date-step" data-action="agenda-day" data-offset="-1" aria-label="Dia anterior">‹</button><label>Dia da agenda<input id="agendaDate" type="date" value="${date}"></label><button type="button" class="date-step" data-action="agenda-day" data-offset="1" aria-label="Próximo dia">›</button></section><section class="panel-section"><div class="section-heading"><div><h2>Nova tarefa</h2><span class="muted">Concluir rende XP e moedas uma vez por ocorrência</span></div></div><form id="taskForm" class="task-form"><label class="field-label">O que você quer fazer?<input name="title" maxlength="90" required placeholder="Ex.: Separar a roupa da academia"></label><div class="task-form-row"><label class="field-label">Tipo<select name="type"><option value="todo">Avulsa</option><option value="daily">Recorrente semanal</option><option value="habit">Hábito</option></select></label><label class="field-label">Dificuldade<select name="difficulty"><option value="easy">Leve · 5 XP</option><option value="medium" selected>Média · 10 XP</option><option value="hard">Importante · 15 XP</option></select></label></div><label class="field-label todo-date-field">Prazo<input name="dueDate" type="date" value="${date}"></label><fieldset class="weekdays-field hidden"><legend>Repetir nos dias</legend><div>${[[0,"Dom"],[1,"Seg"],[2,"Ter"],[3,"Qua"],[4,"Qui"],[5,"Sex"],[6,"Sáb"]].map(([day,label])=>`<label><input type="checkbox" name="days" value="${day}" checked><span>${label}</span></label>`).join("")}</div></fieldset><label class="field-label">Observação (opcional)<input name="notes" maxlength="160" placeholder="Um detalhe para lembrar"></label><button class="button" type="submit">＋ Adicionar tarefa</button></form></section><section class="panel-section"><div class="section-heading"><div><h2>Para este dia</h2><span class="muted">${pending.length} pendentes · ${done.length} concluídas</span></div></div><div class="task-list">${pending.length?pending.map(task=>renderTaskCard(task,date)).join(""):`<div class="empty-card">Tudo em dia por aqui. Você pode descansar ou adicionar uma missão.</div>`}${done.map(task=>renderTaskCard(task,date)).join("")}</div></section>${renderMiniBoss()}`;
}
function renderInventory(){
  currentWorkoutId=null;currentView="inventory";mainNav.classList.remove("hidden");
  const character=data.rpg.character;
  if(!character){appView.innerHTML=`<span class="eyebrow page-eyebrow">MOCHILA</span><h1>Inventário</h1><div class="empty-card">Crie seu personagem na aba Jornada para escolher uma classe e receber sua arma inicial.</div><button class="button" type="button" data-action="go-journey">Criar personagem</button>`;return;}
  const cls=classesV6[character.classId]||classesV6.mage,level=currentLevel(),items=data.rpg.inventory||[];
  appView.innerHTML=`<span class="eyebrow page-eyebrow">MOCHILA DE ${cls.name.toUpperCase()}</span><h1>Inventário</h1><p class="subheading">Itens e armas seguem a classe do personagem. Saldo: <strong>◈ ${data.rpg.coins} moedas</strong></p><section class="panel-section"><div class="section-heading"><div><h2>Arma da classe</h2><span class="muted">Seu equipamento principal</span></div></div><div class="inventory-grid"><article class="inventory-card">${iconMarkup(cls.weaponCol,0,"inventory-icon")}<strong>${cls.weapon}</strong><small>Arma inicial · ${cls.name}</small></article></div></section><section class="panel-section"><div class="section-heading"><div><h2>Habilidades</h2><span class="muted">Desbloqueios nos níveis 50, 100 e 150</span></div></div><div class="skill-grid">${renderSkillCards(character.classId,level)}</div></section><section class="panel-section"><div class="section-heading"><div><h2>Itens encontrados</h2><span class="muted">Recompensas de mini chefe</span></div></div>${items.filter(item=>item.kind==="relic").length?`<div class="inventory-grid">${items.filter(item=>item.kind==="relic").map((item,index)=>`<article class="inventory-card">${iconMarkup(index%2?2:3,1,"inventory-icon")}<strong>${escapeHtml(item.name)}</strong><small>Recompensa do mini chefe · ${cls.name} · Nível ${item.level}</small></article>`).join("")}</div>`:`<div class="empty-card">Derrote um mini chefe para encontrar seu primeiro item especial.</div>`}</section>`;
}
function renderTaskHistory(){
  const entries=[];for(const task of data.tasks||[]){for(const date of task.completedDates||[])entries.push({task,date});if(task.type==="todo"&&task.completedAt)entries.push({task,date:task.completedAt.slice(0,10)});}
  entries.sort((a,b)=>b.date.localeCompare(a.date));
  return `<section class="panel-section"><div class="section-heading"><div><h2>Tarefas concluídas</h2><span class="muted">${entries.length} registros</span></div></div>${entries.length?`<div class="task-list">${entries.map(({task,date})=>`<article class="task-card task-done">${iconMarkup(1,1,"history-task-icon")}<div class="task-body"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(formatDate(date))} · ${task.type==="todo"?"Avulsa":task.type==="daily"?"Recorrente":"Hábito"}</small></div><span class="task-complete-label">Concluída</span></article>`).join("")}</div>`:`<div class="empty-card">Suas tarefas concluídas aparecerão aqui.</div>`}</section>`;
}

const baseSetViewV6=setView;
setView=function(view){
  document.querySelectorAll(".nav-button").forEach(button=>button.classList.toggle("active",button.dataset.view===view));
  if(view==="agenda")return renderAgenda();
  if(view==="inventory")return renderInventory();
  return baseSetViewV6(view);
};
const baseRenderHistoryV6=renderHistory;
renderHistory=function(){baseRenderHistoryV6();appView.insertAdjacentHTML("beforeend",renderTaskHistory());};

appView.addEventListener("submit",async event=>{
  if(event.target.id!=="taskForm")return;
  event.preventDefault();const form=event.target,values=new FormData(form),title=String(values.get("title")||"").trim();
  if(!title)return;
  const type=String(values.get("type")||"todo"),days=values.getAll("days").map(Number);
  const taskValues={title,type,difficulty:String(values.get("difficulty")||"medium"),dueDate:type==="todo"?String(values.get("dueDate")||selectedAgendaDate):"",days:type==="daily"?days:[],notes:String(values.get("notes")||"").trim()};
  if(editingTaskId){const task=data.tasks.find(item=>item.id===editingTaskId);if(task)Object.assign(task,taskValues);editingTaskId=null;await saveState();showToast("Tarefa atualizada.");}
  else{data.tasks.push({id:newId(),...taskValues,completed:false,completedAt:null,completedDates:[],createdAt:new Date().toISOString()});await saveState();showToast("Tarefa adicionada à agenda.");}
  renderAgenda();
},{capture:true});

appView.addEventListener("submit",async event=>{
  if(event.target.id!=="characterForm")return;
  event.preventDefault();event.stopImmediatePropagation();const form=new FormData(event.target),name=String(form.get("characterName")||"").trim();
  const existing=data.rpg.character,classId=String(form.get("heroClass")||"mage"),sex=String(form.get("heroSex")||"woman"),race=String(form.get("heroRace")||"human");
  if(!name)return showToast("Digite um nome para o personagem.");
  data.rpg.character={name,classId,sex,race,createdAt:existing?.createdAt||new Date().toISOString()};
  if(!existing)data.rpg.xp=data.rpg.xp||0;
  if(!data.rpg.inventory.some(item=>item.id==="starter-weapon"))data.rpg.inventory.unshift({id:"starter-weapon",name:classesV6[classId].weapon,kind:"weapon",classId,level:1});
  rpgEditMode=false;await saveState();renderJourney();showToast(existing?"Personagem atualizado.":"Personagem criado. Boa jornada!");
},{capture:true});

appView.addEventListener("change",event=>{
  if(event.target.id==="agendaDate"){selectedAgendaDate=event.target.value||localDate();renderAgenda();return;}
  if(event.target.name==="type"){
    const form=event.target.closest("form"),isTodo=event.target.value==="todo",isDaily=event.target.value==="daily";
    form.querySelector(".todo-date-field").classList.toggle("hidden",!isTodo);
    form.querySelector(".weekdays-field").classList.toggle("hidden",!isDaily);return;
  }
  if(event.target.name==="heroSex"||event.target.name==="heroRace"){
    const form=event.target.closest("form"),sex=form.querySelector('[name="heroSex"]:checked')?.value||"woman",race=form.querySelector('[name="heroRace"]:checked')?.value||"human";
    form.querySelectorAll(".race-option").forEach(option=>{const radio=option.querySelector("input"),preview=option.querySelector(".sprite-portrait"),col={human:0,elf:1,dwarf:2,orc:3}[radio.value];preview.className=spriteClass("portrait",col,sex==="woman"?1:0)+` race-preview race-${radio.value}`;});
    form.querySelector("[data-race-lore]").textContent=raceDescription(race);
  }
},true);

appView.addEventListener("click",async event=>{
  const button=event.target.closest("[data-action]");if(!button)return;
  const action=button.dataset.action;
  if(action==="edit-task"){
    const task=data.tasks.find(item=>item.id===button.dataset.task);if(!task)return;
    editingTaskId=task.id;renderAgenda();const form=appView.querySelector("#taskForm");
    form.elements.title.value=task.title;form.elements.type.value=task.type;form.elements.difficulty.value=task.difficulty;form.elements.dueDate.value=task.dueDate||selectedAgendaDate;form.elements.notes.value=task.notes||"";
    form.querySelector(".todo-date-field").classList.toggle("hidden",task.type!=="todo");form.querySelector(".weekdays-field").classList.toggle("hidden",task.type!=="daily");
    form.querySelectorAll('[name="days"]').forEach(input=>input.checked=(task.days||[]).includes(Number(input.value)));
    form.querySelector('button[type="submit"]').textContent="Salvar alterações";form.scrollIntoView({behavior:"smooth",block:"center"});form.elements.title.focus();return;
  }
  if(action==="complete-task"){
    const task=data.tasks.find(item=>item.id===button.dataset.task);if(!task)return;
    const date=button.dataset.date||selectedAgendaDate;if(taskOccurrence(task,date))return showToast("Essa ocorrência já foi registrada.");
    const reward=taskReward(task),levelBefore=currentLevel();
    if(task.type==="todo"){if(task.completedAt)return;task.completedAt=`${date}T12:00:00`;task.completed=true;}else{task.completedDates=Array.isArray(task.completedDates)?task.completedDates:[];task.completedDates.push(date);}
    const result=awardActivity(reward.xp,reward.coins,reward.damage);await saveState();
    let message=`Missão concluída: +${reward.xp} XP e ${reward.coins} moeda${reward.coins===1?"":"s"}.`;
    if(result.after>levelBefore)message+=` Nível ${result.after}!`;
    if(result.bossMessage)message+=` ${result.bossMessage}`;
    showToast(message);renderAgenda();return;
  }
  if(action==="delete-task"){
    const task=data.tasks.find(item=>item.id===button.dataset.task);if(!task)return;
    if(!window.confirm(`Excluir “${task.title}” da agenda? Os registros anteriores de conclusão continuarão no histórico.`))return;
    data.tasks=data.tasks.filter(item=>item.id!==task.id);await saveState();showToast("Tarefa excluída.");renderAgenda();return;
  }
  if(action==="agenda-day"){
    const date=new Date(`${selectedAgendaDate}T12:00:00`);date.setDate(date.getDate()+Number(button.dataset.offset||0));selectedAgendaDate=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,10);return renderAgenda();
  }
},true);

