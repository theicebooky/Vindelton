'use strict';

const customIconIds = new Set(Object.keys(iconLibrary));
Object.assign(iconLibrary,tablerIconLibrary);

const icons = {
  sidebar:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  check:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18m-13 5h2m4 0h2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chart:'<path d="M4 4v16h16M8 16v-4m4 4V8m4 8V5"/>',
  inbox:'<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l2 3h4l2-3h5"/>',
  template:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
  medical:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  derm:'<path d="M12 21a6 6 0 0 0 6-6c0-4-6-11-6-11s-6 7-6 11a6 6 0 0 0 6 6Z"/><path d="M9 16c0 1 .6 2 2 2"/>',
  research:'<path d="M9 3h6m-5 0v7L5 18a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3m-6 12h8"/>',
  biotech:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
  music:'<path d="M9 17V6l11-2v11m-11 2a3 2 0 1 1-3-2 3 2 0 0 1 3 2zm11-2a3 2 0 1 1-3-2 3 2 0 0 1 3 2z"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12M6 18 18 6M4 11a8 8 0 0 0 7-7m2 16a8 8 0 0 1 7-7"/>',
  publish:'<path d="m4 10 15-5v14L4 15zm3 6 2 5h3l-1-4M22 10v4"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2M6 18l2-2m8-8 2-2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  trash:'<path d="M4 7h16m-10 0V4h4v3m4 0-1 13H7L6 7m4 4v5m4-5v5"/>',
  moon:'<path d="M20.8 14a8.7 8.7 0 0 1-10.9-10.9A9 9 0 1 0 20.8 14Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>',
  photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m4 17 5-4 3 2 4-5 5 6"/>',
  grip:'<path d="M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01" stroke-width="3"/>',
  book:'<path d="M12 6c-2-2-6-3-9-2v15c3-1 7 0 9 2 2-2 6-3 9-2V4c-3-1-7 0-9 2zm0 0v15"/>',
  fitness:'<path d="M3 9v6m4-9v12m10-12v12m4-9v6M7 12h10"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
  edit:'<path d="m5 16-1 4 4-1L20 7l-3-3zM14 7l3 3"/>'
};
const defaultAreas = [
  {id:'medical',label:'Medical training',color:'#5147c1'},
  {id:'derm',label:'Dermatology prep',color:'#ae3d71'},
  {id:'research',label:'Research projects',color:'#187872'},
  {id:'biotech',label:'Biotech planning',color:'#385cbd'},
  {id:'music',label:'Music practice',color:'#7842ae'},
  {id:'ball',label:'Basketball',color:'#a95a19'},
  {id:'publish',label:'Publishing & marketing',color:'#a33f45'}
];
const views = {
  overview:['Overview','home'], projects:['Projects','folder'], actions:['Next actions','check'],
  week:['Calendar','calendar'], deadlines:['Deadlines','clock'], priorities:['Priority matrix','target'],
  progress:['Progress','chart'], journal:['Notes & decisions','template'], templates:['Templates','template']
};
const kinds = {task:'Task',project:'Project',note:'Note',decision:'Decision'};
const statuses = {active:'Active',paused:'Paused',done:'Done'};
const themeColors = {violet:'Violet',ocean:'Ocean',forest:'Forest',rose:'Rose'};
const appearanceModes = {light:'Light',dark:'Dark',system:'Use device setting'};
const defaultIconIds = ['target','medical','derm','research','biotech','music','ball','publish','book',
  'fitness','briefcase','folder','calendar','compass','star'];
const validIcon = name => Object.hasOwn(iconLibrary,name);
const areaIcon = area => area?.icon || (defaultIconIds.includes(area?.id) ? area.id : 'folder');
const taskIcon = item => item.icon || (item.area ? areaIcon(areaFor(item.area)) : '');
const areaColors = ['#5147c1','#ae3d71','#187872','#385cbd','#7842ae','#a95a19','#a33f45','#53751f'];
const hexColor = /^#[0-9a-f]{6}$/i;
const templates = [
  {title:'Study session',icon:'medical',area:'',kind:'task',description:'Plan a study block and record what to revisit.',prompt:'Topic or skill\nLearning objective\nPractice or recall method\nTakeaways and follow-up'},
  {title:'Research milestone',icon:'research',area:'research',kind:'task',description:'Define the evidence or deliverable that marks a milestone.',prompt:'Milestone outcome\nEvidence or deliverable\nDependencies and open questions\nNext action'},
  {title:'Practice session',icon:'music',area:'',kind:'task',description:'Use for music, basketball, or any skill you’re building.',prompt:'Skill focus\nDrill or exercise\nMeasure or observation\nAdjustment for next time'},
  {title:'Launch task',icon:'publish',area:'publish',kind:'task',description:'Plan a publishing or marketing action.',prompt:'Deliverable and audience\nChannel or format\nAssets or approvals needed, if any\nCompletion check'}
];

const storageKey = 'focus-desk-v1';
const photoKeys = {avatar:'focus-desk-avatar',cover:'focus-desk-cover'};
const photoLabels = {avatar:'Profile picture',cover:'Cover photo'};
const photoTypes = 'image/png,image/jpeg,image/webp,image/avif,image/gif';
const validPhoto = value => typeof value === 'string' && /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(value);
const validUpload = file => photoTypes.split(',').includes(file.type) && file.size <= 25 * 1024 * 1024;
const uploadError = 'Choose a JPG, PNG, WebP, AVIF, or GIF image up to 25 MB.';
const deviceDark = window.matchMedia('(prefers-color-scheme: dark)');
const photos = {avatar:'',cover:''};
function readPhoto(kind) {
  try {
    const value = localStorage.getItem(photoKeys[kind]) || '';
    return validPhoto(value) ? value : '';
  } catch { return ''; }
}
Object.keys(photos).forEach(kind => { photos[kind] = readPhoto(kind); });
const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileMenuButton = document.querySelector('[data-action="open-mobile-menu"]');
const mobileLayout = window.matchMedia('(max-width: 850px)');
const cleanState = () => ({items:[],weeks:{},areas:defaultAreas,appearance:{theme:'violet',mode:'light',useCoverBanner:false}});
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(new Date(value).getTime()) && new Date(value).toISOString().slice(0,10) === value;
const optionalDate = value => value === '' || validDate(value);
function inheritTaskAreas(items) {
  const projectAreas = new Map(items.filter(item => item.kind === 'project').map(item => [item.id,item.area]));
  return items.map(item => {
    const inherited = projectAreas.get(item.project);
    return item.kind === 'task' && inherited !== undefined && item.area !== inherited ?
      {...item,area:inherited} : item;
  });
}
function validate(data) {
  if (!data || !Array.isArray(data.items) || !data.weeks || Array.isArray(data.weeks) ||
      typeof data.weeks !== 'object') throw new Error('Invalid backup');
  const areas = Object.hasOwn(data,'areas') ? data.areas : defaultAreas;
  const appearance = Object.hasOwn(data,'appearance') ? data.appearance : cleanState().appearance;
  if (!Array.isArray(areas) || !areas.every(area => area && typeof area.id === 'string' &&
      /^[a-z][a-z0-9-]*$/.test(area.id) && typeof area.label === 'string' && area.label.trim() &&
      typeof area.color === 'string' && hexColor.test(area.color) &&
      (area.icon === undefined || validIcon(area.icon))) ||
      !appearance || !Object.hasOwn(themeColors,appearance.theme) || !Object.hasOwn(appearanceModes,appearance.mode)) {
    throw new Error('Invalid workspace preferences');
  }
  const areaIds = new Set(areas.map(area => area.id));
  const ids = new Set(data.items.map(item => item?.id));
  const projects = new Set(data.items.filter(item => item?.kind === 'project').map(item => item.id));
  const valid = areaIds.size === areas.length && ids.size === data.items.length && data.items.every(item => item &&
    ['id','title','body','area','project','updated'].every(key => typeof item[key] === 'string') &&
    item.id && item.title.trim() && Object.hasOwn(kinds,item.kind) &&
    (Object.hasOwn(statuses,item.status) || item.status === 'inbox') &&
    (!item.area || areaIds.has(item.area)) &&
    (!item.project || (item.kind !== 'project' && projects.has(item.project))) &&
    typeof item.urgent === 'boolean' && typeof item.important === 'boolean' &&
    optionalDate(item.due) && (item.planned === undefined || optionalDate(item.planned)) &&
    (item.icon === undefined || validIcon(item.icon)) &&
    (item.todos === undefined || (Array.isArray(item.todos) && item.todos.every(todo =>
      todo && validDate(todo.date) && typeof todo.done === 'boolean') &&
      new Set(item.todos.map(todo => todo.date)).size === item.todos.length)) &&
    (item.photos === undefined || (Array.isArray(item.photos) && item.photos.every(photo =>
      photo && typeof photo.name === 'string' && validPhoto(photo.src)))));
  if (!valid || !Object.entries(data.weeks).every(([key,val]) => validDate(key) && typeof val === 'string')) {
    throw new Error('Invalid backup');
  }
  const items = data.items.map(({planned,...item}) => {
    if (item.status === 'inbox') item.status = 'active';
    if (item.todos === undefined && (item.kind === 'task' || item.kind === 'project')) {
      const legacy = item.body.match(/(?:^|\n\n)Previous planned work date: (\d{4}-\d{2}-\d{2})$/);
      const date = planned || legacy?.[1];
      if (validDate(date)) {
        item.todos = [{date,done:item.status === 'done'}];
        if (!planned) item.body = item.body.slice(0,legacy.index);
      }
    }
    return item;
  });
  return {items:inheritTaskAreas(items),weeks:data.weeks,areas,
    appearance:{...appearance,useCoverBanner:appearance.useCoverBanner === true}};

}

let startupIssue = '';
let state = cleanState();
try {
  const saved = localStorage.getItem(storageKey);
  if (saved) state = validate(JSON.parse(saved));
} catch {
  startupIssue = 'Saved data could not be read in this browser.';
}
let view = 'overview';
let openProjectId = '';
let matrixKind = 'task';
let deadlineKind = 'project';
let projectSort = 'due';
let projectListSort = 'due';
let groupProjectsByArea = false;
let selectedProjectArea = null;
let groupProjectTasks = true;
let filter = '';
let noteTimer;
let pendingWeekSave;
let toastTimer;
let returnFocus;
const weekdayFormatter = new Intl.DateTimeFormat('en-GB',{weekday:'short',timeZone:'UTC'});
const bangkokDate = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'});
const today = () => {
  const parts = Object.fromEntries(bangkokDate.formatToParts(new Date()).map(part => [part.type,part.value]));
  return [parts.year,parts.month,parts.day].join('-');
};
function addDays(date, amount) {
  const day = new Date(date + 'T00:00:00Z');
  day.setUTCDate(day.getUTCDate() + amount);
  return day.toISOString().slice(0,10);
}
function monday(date) { return addDays(date,-((new Date(date).getUTCDay()+6)%7)); }
let selectedDate = today();
let week = monday(selectedDate);

const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconLibrary[name]?.[3] || icons[name] || icons.folder) + '</svg>';
const tile = (name, style='') => '<span class="tile-icon"' + style + '>' + icon(name) + '</span>';
function dateText(date) {
  const [year,month,day] = date.split('-');
  return day + '/' + month + '/' + (year.startsWith('20') ? year.slice(2) : year);
}
const dayText = date => weekdayFormatter.format(new Date(date)) + ', ' + dateText(date);
function parseDayFirst(value) {
  if (!value.trim()) return '';
  const match = value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/);
  if (!match) return null;
  const [,day,month,year] = match;
  const date = (year.length === 2 ? '20' + year : year) + '-' + month.padStart(2,'0') + '-' + day.padStart(2,'0');
  return validDate(date) && date.slice(0,4) !== '0000' ? date : null;
}
function dateField(name,label,date,{required=false,autoFocus=false,min='',max=''}={}) {
  return '<div class="date-field"><label for="date-' + name + '">' + label + '</label><div class="date-field-input">' +
    '<input type="text" id="date-' + name + '" name="' + name + '" value="' + (date ? dateText(date) : '') +
    '" placeholder="DD/MM/YY" autocomplete="off" maxlength="10" data-day-first' + (required ? ' required' : '') +
    (autoFocus ? ' autofocus' : '') + '><button type="button" class="icon-button date-picker-button" data-action="pick-date" ' +
    'aria-label="Open calendar for ' + label + '">' + icon('calendar') + '</button>' +
    '<input class="native-date-picker" type="date" value="' + date + '" aria-hidden="true" tabindex="-1"' +
    (min ? ' min="' + min + '"' : '') + (max ? ' max="' + max + '"' : '') + '></div></div>';
}
function readDateField(input) {
  const date = parseDayFirst(input.value);
  const picker = input.parentElement.querySelector('.native-date-picker');
  let message = '';
  if (date === null || (!date && input.required)) message = 'Enter a valid date in DD/MM/YY format.';
  else if (date && ((picker.min && date < picker.min) || (picker.max && date > picker.max))) {
    message = 'Enter a date from ' + dateText(picker.min) + ' to ' + dateText(picker.max) + '.';
  }
  input.setCustomValidity(message);
  if (message) { input.reportValidity(); return null; }
  return date;
}
function jumpToDate(input) {
  const date = readDateField(input);
  if (!date || !flushWeekNote()) return;
  if (date !== selectedDate) setCalendarDate(date);
  document.querySelector('#date-week-date')?.focus();
}
const areaFor = id => state.areas.find(area => area.id === id);
const itemFor = id => state.items.find(item => item.id === id);
const byDate = field => (a,b) => (a[field] || '9999-99-99').localeCompare(b[field] || '9999-99-99') ||
  b.updated.localeCompare(a.updated);
const active = item => item.status === 'active';
const actionable = item => item.kind === 'task' || item.kind === 'project';
const openDeadline = item => actionable(item) && item.due && item.status !== 'done';
const activeProjects = () => state.items.filter(item => item.kind === 'project' && active(item));
const nextActions = () => state.items.filter(item => item.kind === 'task' && active(item))
  .sort((a,b) => Number(b.urgent)-Number(a.urgent) || Number(b.important)-Number(a.important) || byDate('due')(a,b));

function flash(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'),3800);
}
function save(next) {
  if (window.vindeltonAccounts?.ownsWorkspace()) {
    if (!window.vindeltonAccounts.persist(next,photos)) return false;
  } else try { localStorage.setItem(storageKey,JSON.stringify(next)); }
  catch { flash('Could not save. Browser storage may be full or disabled.'); return false; }
  state = next;
  startupIssue = '';
  window.vindeltonAccounts?.noteGuestEdit();
  return true;
}
function update(item) {
  const next = state.items.some(entry => entry.id === item.id) ?
    state.items.map(entry => entry.id === item.id ? item : entry) : [item,...state.items];
  return save({...state,items:inheritTaskAreas(next)});
}
function empty(name,title,message,button='') {
  return '<div class="empty">' + tile(name) + '<h3>' + title + '</h3><p>' + message + '</p>' + button + '</div>';
}
function button(label,action,name='',style='secondary',attributes='') {
  return '<button type="button" class="button ' + style + '" data-action="' + action + '" ' + attributes + '>' +
    (name ? icon(name) : '') + label + '</button>';
}
function navButton(id,label){return '<button class="button quiet" data-view="' + id + '">' + label + '</button>';}
function panel(title,name,inner,action='') {
  return '<section class="panel"><div class="panel-head"><h2 class="heading-icon">' + icon(name) + title +
    '</h2>' + action + '</div>' + inner + '</section>';
}
function progressFor(project) {
  const tasks = state.items.filter(item => item.kind === 'task' && item.project === project.id);
  const done = tasks.filter(item => item.status === 'done').length;
  return {total:tasks.length,done,percent:tasks.length ? Math.round(done/tasks.length*100) : 0};
}
function row(item, showDue=true, calendarEntry, showTaskActions=true) {
  const area = areaFor(item.area);
  const parent = itemFor(item.project);
  const details = [area?.label, parent?.title, item.kind !== 'task' ? kinds[item.kind] : '', item.status !== 'active' ? statuses[item.status] : ''].filter(Boolean);
  const due = showDue && item.due;
  const late = due && item.status !== 'done' && item.due < today();
  const picture = item.kind === 'task' && taskIcon(item);
  const nextTodo = !calendarEntry && nextTodoDate(item);
  const planned = nextTodo ?
    '<small class="row-planned">To-do <time datetime="' + nextTodo + '">' + dateText(nextTodo) + '</time></small>' : '';
  const todo = calendarEntry?.todo;
  const eventLabels = calendarEntry?.due ? '<span class="row-calendar-labels"><span class="calendar-event due-event">Due</span></span>' : '';
  const taskActions = showTaskActions && item.kind === 'task' && !calendarEntry ? '<div class="task-actions">' +
    iconAction('Edit task: ' + item.title,'edit','edit',item.id) +
    iconAction('Permanently delete task: ' + item.title,'delete','trash',item.id) + '</div>' : '';
  return '<li class="row ' + ((todo ? todo.done : item.status === 'done') ? 'done' : '') + '">' +
    (todo ? '<label class="row-check"><input class="check" type="checkbox" data-todo-check="' + escape(item.id) +
      '" data-date="' + todo.date + '" aria-label="Check off ' + escape(item.title) + ' for ' + dateText(todo.date) + '"' +
      (todo.done ? ' checked' : '') + '></label>' : !calendarEntry && item.kind === 'task' ?
      '<label class="row-check"><input class="check" type="checkbox" data-check="' + escape(item.id) +
      '" aria-label="Complete ' + escape(item.title) + '" ' + (item.status === 'done' ? 'checked' : '') + '></label>' :
      '<span class="dot" style="--area:' + (area?.color || '#847e9e') + '"></span>') +
    '<button type="button" class="row-text" data-action="' + (item.kind === 'project' ? 'open-project' : item.kind === 'task' ? 'open-task' : 'edit') +
    '" data-id="' + escape(item.id) + '"><strong>' +
    '<span class="row-title">' + (picture ? '<span class="entry-area-icon" style="--area:' +
      (area?.color || 'var(--accent)') + '">' + icon(picture) + '</span>' : '') + escape(item.title) + '</span></strong>' +
    (!calendarEntry && details.length ? '<small>' + escape(details.join(' · ')) + '</small>' : '') + planned + eventLabels +
    '</button>' + (due ? '<time datetime="' + item.due + '" class="pill ' + (late ? 'overdue' : '') + '">' +
    (late ? 'Overdue · ' : '') + dateText(item.due) + '</time>' : '') + taskActions + (todo ?
      '<button type="button" class="icon-button" data-action="edit-todo" data-id="' + escape(item.id) +
      '" data-date="' + todo.date + '" aria-label="Change to-do date for ' + escape(item.title) + '">' + icon('edit') + '</button>' : '') + '</li>';
}
function rows(items,showDue=true,showTaskActions=true) {
  return '<ul class="rows">' + items.map(item => row(item,showDue,undefined,showTaskActions)).join('') + '</ul>';
}
function stat(label,value,name,destination,tint,color) {
  return '<button class="stat" data-view="' + destination + '">' +
    tile(name,' style="--tile:' + tint + ';--tile-ink:' + color + '"') + '<span><b>' + value +
    '</b><small>' + label + '</small></span></button>';
}
function heading(title,description,action='') {
  return '<div class="page-heading"><div><h1>' + title + '</h1><p class="description">' + description + '</p></div>' + action + '</div>';
}
function legalFooter() {
  return '<footer class="workspace-legal"><small>© ' + today().slice(0,4) + ' Vindelton</small>' +
    '<nav aria-label="Legal"><a href="privacy/">Privacy Policy</a>' +
    '<a href="terms/">Terms of Service</a></nav></footer>';
}
function overview() {
  const projects = activeProjects();
  const actions = nextActions();
  const deadlines = state.items.filter(openDeadline).sort(byDate('due'));
  const weekStart = monday(today());
  const countWeek = deadlines.filter(item => item.due >= weekStart && item.due <= addDays(weekStart,6)).length;
  const showCover = state.appearance.useCoverBanner && photos.cover;
  const art = showCover ? photoImage('cover','hero-cover') : '<div class="hero-art" aria-hidden="true"><div class="orbit"></div></div>';
  return '<section class="hero' + (showCover ? ' has-cover' : '') + '">' + art + '<span class="eyebrow">' +
    icon('calendar') + dayText(today()) +
    '</span><h1>Welcome, ' + escape(displayName()) + '.</h1><p>Plan projects, track tasks and deadlines, and organize notes in one workspace.</p>' +
    button('Open calendar','open-week','calendar') + '</section>' + (window.vindeltonAccounts?.overview() || '') + '<section class="stats" aria-label="Workspace totals">' +
    stat('Active projects',projects.length,'folder','projects','#efeaff','#5839c3') +
    stat('Next actions',actions.length,'check','actions','#e5f6ee','#217251') +
    stat('Open deadlines',deadlines.length,'clock','deadlines','#fdf0e1','#935717') +
    stat('Due this week',countWeek,'calendar','week','#e8efff','#395ab7') +
    '</section><div class="dashboard-grid">' +
    panel('Next actions','check',actions.length ? rows(actions.slice(0,4),true,false) :
      empty('check','No next actions yet','Add a task you can act on.',button('Add task','new-task','plus','quiet')),navButton('actions','View all')) +
    panel('Deadlines','clock',deadlines.length ? rows(deadlines.slice(0,4),true,false) :
      empty('clock','No deadlines entered','Add a due date to a project or task.'),navButton('deadlines','View all')) +
    '</div><div class="section-head"><h2>Areas of focus</h2>' + button('Manage areas','manage-areas','','quiet') +
    '</div><section class="area-grid" aria-label="Areas of focus">' +
    state.areas.map(area => '<button class="area-card" data-view="' + area.id + '" style="--area:' + area.color + '">' + tile(areaIcon(area)) +
      '<strong>' + escape(area.label) + '</strong><small>' + projects.filter(project => project.area === area.id).length +
      ' active projects</small></button>').join('') + '</section>' +
    (window.vindeltonAccounts?.ownsWorkspace() ? '' : legalFooter());
}
function filterBar(options) {
  return '<div class="toolbar" aria-label="Filter entries">' + options.map(([key,label]) =>
    button(label,'filter','','secondary','data-id="' + key + '" aria-pressed="' + String(filter === key) + '"')).join('') + '</div>';
}
function itemsPage(title,description,items,filterOptions,action,emptyTitle='No entries here yet') {
  return heading(title,description,action) + (filterOptions ? filterBar(filterOptions) : '') +
    '<section class="panel">' + (items.length ? rows(items) : empty('inbox',emptyTitle,'Entries will appear here as you add or organize them.')) + '</section>';
}
function priorities() {
  const items = state.items.filter(item => item.kind === matrixKind && item.status !== 'done');
  const quadrants = [
    [true,true,'Urgent and important','#c05370'],[true,false,'Urgent only','#c38642'],
    [false,true,'Important long term','#7060ca'],[false,false,'Neither marked','#9290a8']
  ];
  const add = matrixKind === 'project' ? button('Add project','new-project','plus','primary') :
    button('Add task','new-task','plus','primary');
  return heading('Priority matrix','Set urgency and long-term importance independently on a task or project.',add) +
    '<div class="toolbar" role="group" aria-label="Priority matrix view">' +
    [['task','Tasks'],['project','Projects']].map(([kind,label]) =>
      button(label,'matrix-kind','','secondary','data-id="' + kind + '" aria-pressed="' + (matrixKind === kind) + '"')).join('') +
    '</div><div class="matrix">' + quadrants.map(([urgent,important,title,color]) => {
      const matches = items.filter(item => item.urgent === urgent && item.important === important).sort(byDate('due'));
      return '<section class="quadrant" style="--group:' + color + '"><h2>' + title + '</h2>' +
        (matches.length ? rows(matches) : '<p class="quiet-text">No entries</p>') + '</section>';
    }).join('') + '</div>';
}
function iconAction(label,action,name,id) {
  return '<button type="button" class="icon-button" data-action="' + action + '" data-id="' + escape(id) +
    '" title="' + escape(label) + '" aria-label="' + escape(label) + '">' + icon(name) + '</button>';
}
function projectCard(project, showProgress) {
  const area = areaFor(project.area);
  const result = progressFor(project);
  const due = project.due ? ' · Due ' + dateText(project.due) : '';
  return '<article class="panel progress-card project-card"><div class="project-card-head">' +
    '<button type="button" class="project-open row-text" data-action="open-project" data-id="' +
    escape(project.id) + '"><strong>' + escape(project.title) + '</strong></button><div class="project-card-actions">' +
    iconAction('Edit project','edit','edit',project.id) + iconAction('Delete project','delete','trash',project.id) +
    '</div></div><div class="project-meta"><span class="legend">' +
    (area ? '<span class="dot" style="--area:' + area.color + '"></span> ' + escape(area.label) + ' · ' : '') +
    statuses[project.status] + due + '</span>' +
    (showProgress ? '<span class="legend">' +
      (result.total ? result.done + ' of ' + result.total + ' tasks complete · ' + result.percent + '%' : 'No linked tasks') +
      '</span>' + (result.total ? '<progress max="100" value="' + result.percent + '" aria-label="Linked tasks completed"></progress>' : '') : '') +
    '</div></article>';
}
function projectDetail(project) {
  // New entries are prepended to state.items and keep their position when edited.
  const linked = state.items.filter(item => item.project === project.id);
  if (projectSort === 'due') {
    linked.sort((a,b) => (a.due || '9999-99-99').localeCompare(b.due || '9999-99-99'));
  }
  const controls = '<div class="project-entry-controls">' +
    '<label>Sort by <select id="project-sort">' + options([['due','Due date (soonest first)'],['added','Date added (newest first)']],projectSort) +
    '</select></label><label><input type="checkbox" class="check" id="group-project-tasks"' +
    (groupProjectTasks ? ' checked' : '') + '> Separate finished tasks</label></div>';
  return '<div class="toolbar">' + button('Back to ' + (view === 'progress' ? 'progress' : view === 'projects' ? 'projects' : 'workspace'),'back-project') +
    '</div>' + heading(escape(project.title),
    [areaFor(project.area)?.label,statuses[project.status],project.due ? 'Due ' + dateText(project.due) : '',
      nextTodoDate(project) ? 'To-do ' + dateText(nextTodoDate(project)) : ''].filter(Boolean).map(escape).join(' · '),
    '<div class="actions">' + button('Edit project','edit','edit','secondary','data-id="' + escape(project.id) + '"') +
    button('Add entry','link-task','plus','primary','data-id="' + escape(project.id) + '"') + '</div>') +
    panel('Project entries','template',controls + projectEntries(linked)) +
    (project.body || project.photos?.length ? '<section class="panel project-details"><h2>Project details</h2>' +
      (project.body ? '<p class="detail">' + escape(project.body) + '</p>' : '') + entryGallery(project.photos || []) + '</section>' : '');
}
function projectEntries(linked) {
  if (!linked.length) return empty('template','No project entries yet','Add an entry to start planning this project.');
  if (!groupProjectTasks) return rows(linked);
  const groups = [
    ['Unfinished tasks',linked.filter(item => item.kind === 'task' && item.status !== 'done')],
    ['Finished tasks',linked.filter(item => item.kind === 'task' && item.status === 'done')],
    ['Notes &amp; decisions',linked.filter(item => item.kind !== 'task')]
  ];
  return groups.filter(([,items]) => items.length).map(([label,items]) =>
    '<section class="project-entry-group"><h3>' + label + ' <span>' + items.length + '</span></h3>' +
    rows(items) + '</section>').join('');
}

function progress() {
  const projects = state.items.filter(item => item.kind === 'project');
  const completed = state.items.filter(item => actionable(item) && item.status === 'done').sort((a,b) => b.updated.localeCompare(a.updated));
  return heading('Progress','Review completed work and see how many linked tasks are done in each project.') +
    (projects.length ? '<div class="progress-grid">' + projects.map(project => projectCard(project,true)).join('') + '</div>' : '') +
    panel('Completed work','chart',completed.length ? rows(completed) :
      empty('chart','Nothing completed yet','Mark a task or project done to track it here.'));
}
function templatesPage() {
  return heading('Templates','Start with reusable prompts, then adapt them to the work.',
    button('Add entry','new-template-entry','plus','primary')) + '<div class="template-grid">' +
    templates.map((template,i) => '<section class="template-card">' + tile(template.icon) + '<h2>' + template.title +
      '</h2><p class="description">' + template.description + '</p><pre>' + template.prompt +
      '</pre>' + button('Use template','template','plus','secondary','data-id="' + i + '"') + '</section>').join('') + '</div>';
}
const projectListSortOptions = [
  ['due','Due date (soonest first)'],
  ['newest','Date created (newest first)'],['oldest','Date created (oldest first)'],
  ['title','Name (A–Z)'],['updated','Recently updated']
];
const unassignedProjectArea = {id:'',label:'No area',color:'var(--muted)'};
function projectGrid(projects) {
  return '<div class="progress-grid">' + projects.map(project => projectCard(project,false)).join('') + '</div>';
}
function projectAreaSection(area,projects) {
  return '<section class="project-area-section" aria-labelledby="project-area-' + area.id + '" style="--area:' + area.color + '">' +
    '<h2 class="project-area-heading" id="project-area-' + area.id + '">' + escape(area.label) + '</h2>' +
    projectGrid(projects) + '</section>';
}
function projectsByArea(projects) {
  const groups = new Map();
  for (const project of projects) {
    if (!groups.has(project.area)) groups.set(project.area,[]);
    groups.get(project.area).push(project);
  }
  return '<div class="project-area-groups">' + [...state.areas,unassignedProjectArea]
    .filter(area => groups.has(area.id))
    .map(area => projectAreaSection(area,groups.get(area.id))).join('') + '</div>';
}
function projectAreaControls(areas) {
  const choices = [{id:null,label:'All areas'},...areas];
  return '<div class="project-area-controls"><div class="project-area-filter">' +
    '<span aria-hidden="true">Area:</span><div class="project-area-picker" role="group" aria-label="Area">' +
    choices.map(area => button(
      (area.color ? '<span class="dot" style="--area:' + area.color + '" aria-hidden="true"></span>' : '') + escape(area.label),
      'project-area','','secondary','data-id="' + (area.id ?? '') + '"' +
      (area.id === null ? ' data-all-areas' : '') + ' aria-pressed="' + (selectedProjectArea === area.id) + '"'
    )).join('') + '</div></div>' +
    (selectedProjectArea === null ?
      '<button type="button" class="button secondary project-group-toggle" data-action="group-projects-by-area" role="switch" aria-checked="' +
      groupProjectsByArea + '"><span class="switch-track" aria-hidden="true"></span>Group by area</button>' : '') + '</div>';
}
function projectsPage() {
  const wanted = filter || 'active';
  // Entries stay in creation order when edited. New entries go at the front.
  const allProjects = state.items.filter(item => item.kind === 'project');
  const areas = allProjects.some(project => !project.area) ? [...state.areas,unassignedProjectArea] : state.areas;
  if (selectedProjectArea !== null && !areas.some(area => area.id === selectedProjectArea)) selectedProjectArea = null;
  const projects = allProjects.filter(item => (wanted === 'all' || item.status === wanted) &&
    (selectedProjectArea === null || item.area === selectedProjectArea));
  switch (projectListSort) {
    case 'oldest': projects.reverse(); break;
    case 'title': projects.sort((a,b) => a.title.localeCompare(b.title)); break;
    case 'updated': projects.sort((a,b) => b.updated.localeCompare(a.updated)); break;
    case 'due': projects.sort(byDate('due')); break;
  }
  return heading('Projects','Review active work and revisit paused or completed projects.',
    button('New project','new-project','plus','primary')) +
    '<div class="project-list-controls">' +
    filterBar([['','Active'],['paused','Paused'],['done','Done'],['all','All']]) +
    '<label>Sort by <select id="project-list-sort">' + options(projectListSortOptions,projectListSort) +
    '</select></label></div>' +
    projectAreaControls(areas) +
    (projects.length ? (selectedProjectArea === null && groupProjectsByArea ? projectsByArea(projects) : projectGrid(projects)) :
      '<section class="panel">' + empty('folder','No projects in this view','Try another status or area.') + '</section>');
}
function deadlinesPage() {
  const showProjects = deadlineKind === 'project';
  const deadlines = state.items.filter(item =>
    item.kind === deadlineKind && item.due && (filter === 'all' || item.status !== 'done')).sort(byDate('due'));
  return heading('Deadlines','Review the due dates you’ve entered, including overdue work.',
    button('Add dated task','new-task','plus','primary')) +
    '<div class="deadline-controls"><div class="toolbar" role="group" aria-label="Deadline type">' +
    [['project','Projects'],['task','Tasks']].map(([kind,label]) =>
      button(label,'deadline-kind','','secondary','data-id="' + kind + '" aria-pressed="' + (deadlineKind === kind) + '"')).join('') +
    '</div>' + filterBar([['','Open'],['all','All']]) + '</div>' +
    panel(showProjects ? 'Project deadlines' : 'Task deadlines',showProjects ? 'folder' : 'check',
      deadlines.length ? rows(deadlines) :
        '<p class="quiet-text">No ' + (filter === 'all' ? '' : 'open ') + deadlineKind + ' deadlines.</p>');
}
function content() {
  const project = itemFor(openProjectId);
  if (project?.kind === 'project') return projectDetail(project);
  const items = state.items;
  const area = areaFor(view);
  const filters = ['project','task','note','decision'].map(kind => [kind,kinds[kind]]).concat([['','All']]);
  if (area) return itemsPage(escape(area.label),'Projects, tasks, notes, and decisions in this area.',
    items.filter(item => item.area === view && (!filter || item.kind === filter)),filters,button('Add task','new-area','plus','primary'));
  switch (view) {
    case 'projects': return projectsPage();
    case 'actions':
      return itemsPage('Next actions','Tasks marked active, with urgent and important items first.',nextActions(),null,
        button('Add task','new-task','plus','primary'),'No next actions yet');
    case 'journal':
      return itemsPage('Notes &amp; decisions','Find observations and decisions across all areas.',
        items.filter(item => (item.kind === 'note' || item.kind === 'decision') && (!filter || item.kind === filter)),
        [['','All'],['note','Notes'],['decision','Decisions']],button('Add note or decision','new-note','plus','primary'));
    case 'deadlines': return deadlinesPage();
    case 'week': return calendar();
    case 'priorities': return priorities();
    case 'progress': return progress();
    case 'templates': return templatesPage();
    case 'settings': return settingsPage();
    default: return overview();
  }
}
function isDarkMode() {
  const mode = state.appearance.mode;
  return mode === 'dark' || (mode === 'system' && deviceDark.matches);
}
function renderAppearance() {
  document.documentElement.dataset.theme = state.appearance.theme;
  document.documentElement.dataset.mode = state.appearance.mode;
  const dark = isDarkMode();
  document.querySelectorAll('.mode-toggle').forEach(toggle => {
    toggle.setAttribute('aria-pressed',String(dark));
    toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    (toggle.querySelector('[data-mode-icon]') || toggle).innerHTML = icon(dark ? 'sun' : 'moon');
  });
}
const displayName = () => window.vindeltonAccounts?.displayName() || 'Guest';
const avatarInitial = () => Array.from(displayName())[0]?.toLocaleUpperCase() || 'V';
function render() {
  renderAppearance();
  document.querySelector('#sidebar-display-name').textContent = displayName();
  document.querySelector('#sidebar-avatar').innerHTML = photos.avatar ? photoImage('avatar') : escape(avatarInitial());
  const profile = document.querySelector('.profile-button');
  profile.setAttribute('aria-label',displayName() + ', workspace settings');
  if (view === 'settings') profile.setAttribute('aria-current','page');
  else profile.removeAttribute('aria-current');
  document.querySelectorAll('.mobile-nav [data-view],.mobile-menu-footer [data-view]').forEach(control => {
    if (control.dataset.view === view) control.setAttribute('aria-current','page');
    else control.removeAttribute('aria-current');
  });
  mobileMenuButton.classList.toggle('active',!['overview','projects','week'].includes(view));
  const workspace = '<p class="nav-label">Workspace</p>' +
    Object.entries(views).map(([id,[label,name]]) => '<button type="button" class="nav-button ' + (view===id?'active':'') +
      '" data-view="' + id + '" ' + (view===id?'aria-current="page"':'') + '>' + icon(name) + label + '</button>').join('');
  const areas = '<p class="nav-label">Areas of focus</p>' + state.areas.map(area =>
    '<button type="button" class="nav-button ' + (view===area.id?'active':'') + '" data-view="' + area.id + '" ' +
    (view===area.id?'aria-current="page"':'') + '><span class="area-nav-icon" style="--area:' + area.color + '">' +
      icon(areaIcon(area)) + '</span>' + escape(area.label) + '</button>').join('');
  document.querySelector('#nav').innerHTML = workspace;
  document.querySelector('#area-nav').innerHTML = areas;
  document.querySelector('#mobile-workspace-nav').innerHTML = workspace;
  document.querySelector('#mobile-area-nav').innerHTML = areas;
  const areaPickerScroll = main.querySelector('.project-area-picker')?.scrollLeft;
  main.innerHTML = (startupIssue ? '<p class="quiet-text" role="alert">' + escape(startupIssue) + '</p>' : '') + content();
  const areaPicker = main.querySelector('.project-area-picker');
  if (areaPicker) {
    const selected = areaPicker.querySelector('[aria-pressed="true"]');
    areaPicker.scrollLeft = areaPickerScroll ??
      Math.max(0,selected.getBoundingClientRect().right - areaPicker.getBoundingClientRect().right + 4);
  }
}
function navigate(destination) {
  if (destination !== 'settings' && !Object.hasOwn(views,destination) && !areaFor(destination)) return;
  if (!flushWeekNote()) return;
  if (mobileMenu.open) mobileMenu.close();
  view = destination;
  openProjectId = '';
  filter = '';
  render();
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}

function openDialog(title,inner) {
  dialog.classList.remove('writing-dialog');
  delete dialog.dataset.todoDay;
  if (!dialog.open) returnFocus = document.activeElement;
  dialog.innerHTML = '<div class="section-head"><h2 id="dialog-title">' + title +
    '</h2><button type="button" class="icon-button" data-action="close" aria-label="Close">' + icon('close') + '</button></div>' + inner;
  dialog.setAttribute('aria-labelledby','dialog-title');
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('[autofocus]')?.focus();
}
dialog.addEventListener('close',() => {
  delete dialog.dataset.todoDay;
  if (returnFocus?.isConnected) returnFocus.focus();
  else main.focus();
});
function options(entries,selected) {
  return entries.map(([key,label]) => '<option value="' + escape(key) + '" ' +
    (key === selected ? 'selected' : '') + '>' + escape(label) + '</option>').join('');
}
function openTask(item, showPast=false) {
  const area = areaFor(item.area);
  const project = itemFor(item.project);
  const id = 'data-id="' + escape(item.id) + '"';
  const fields = [
    ['Status',statuses[item.status]],['Area of focus',area?.label],['Project',project?.title],
    ['Due date',item.due ? dateText(item.due) : 'No due date'],
    ['Priority',[item.urgent ? 'Urgent' : '',item.important ? 'Important long term' : ''].filter(Boolean).join(' · ')]
  ];
  openDialog(escape(item.title),'<div class="task-details">' +
    '<dl class="task-facts">' + fields.filter(([,value]) => value).map(([label,value]) =>
      '<div><dt>' + label + '</dt><dd>' + escape(value) + '</dd></div>').join('') + '</dl>' +
    (item.body ? '<section><h3>Details</h3><p class="detail">' + escape(item.body) + '</p></section>' : '') +
    entryGallery(item.photos || []) + todoHistory(item.todos || [],item.id,showPast) +
    '<div class="task-detail-actions">' + button('Edit task','edit','edit','secondary',id + ' data-from-task') + '</div></div>');
  const title = dialog.querySelector('#dialog-title');
  title.tabIndex = -1;
  title.focus();
}
function editor(item, defaults={}, allowedKinds) {
  const draft = item || {kind:'task',title:'',body:'',area:'',project:'',status:'active',
    due:'',urgent:false,important:false,...defaults};
  const projects = state.items.filter(entry => entry.kind === 'project' && entry.id !== item?.id);
  const types = allowedKinds || [draft.kind];
  const typeField = types.length > 1 ?
    '<label>Type<select name="kind">' + options(types.map(kind => [kind,kinds[kind]]),draft.kind) + '</select></label>' :
    '<input type="hidden" name="kind" value="' + draft.kind + '">';
  openDialog(item || types.length === 1 ? (item ? 'Edit ' : 'New ') + kinds[draft.kind].toLowerCase() : 'New entry',
    '<form id="editor" class="editor" data-id="' + escape(item?.id || '') + '">' +
    (types.length > 1 ? '<div class="form-grid">' : '') + typeField +
    '<label>Status<select name="status">' + options(Object.entries(statuses),draft.status) + '</select></label>' +
    (types.length > 1 ? '</div>' : '') +
    '<label>Title<input name="title" required maxlength="180" autofocus value="' + escape(draft.title) + '"></label>' +
    '<div class="form-grid"><label>Area<select name="area">' +
    options([['','No area'],...state.areas.map(area => [area.id,area.label])],draft.area) +
    '</select><small id="inherited-area" hidden>Inherited from the linked project.</small></label>' +
    '<label id="project-field">Linked project<select name="project">' +
    options([['','No project'],...projects.map(project => [project.id,project.title])],draft.project) + '</select></label></div>' +
    '<div id="dates">' + dateField('due','Due date',draft.due) + '</div>' +
    (defaults.todoDate ? '<div class="todo-history-panel"><strong>Planned to-do date</strong><time datetime="' +
      defaults.todoDate + '">' + dateText(defaults.todoDate) + '</time></div>' :
      draft.kind === 'task' || draft.kind === 'project' ? todoHistory(draft.todos || []) : '') +
    '<details id="task-icon-field" class="task-icon-settings"><summary>Task icon <span data-task-icon-summary></span></summary>' +
    iconPicker(draft.icon || '',true) + '</details>' +
    '<div class="flags" id="flags"><label><input class="check" type="checkbox" name="urgent" ' + (draft.urgent ? 'checked' : '') +
    '> Urgent</label><label><input class="check" type="checkbox" name="important" ' + (draft.important ? 'checked' : '') +
    '> Important long term</label></div>' +
    '<label class="entry-body-label"><span id="entry-body-title">Details</span><textarea name="body" rows="5" placeholder="Notes, next steps, or decision rationale">' + escape(draft.body) + '</textarea></label>' +
    '<fieldset id="entry-photos" class="entry-photos"><legend>Pictures</legend><div id="entry-gallery"></div>' +
    '<label class="entry-upload">Add pictures<input type="file" id="entry-upload" accept="' + photoTypes + '" multiple></label>' +
    '<p id="entry-photo-status" role="status" hidden></p></fieldset>' +
    '<p id="entry-save-error" role="alert" hidden></p>' +
    '<footer>' + (item ? button(item.kind === 'task' ? 'Permanently delete task' : 'Delete','delete','','danger',
      'data-id="' + escape(item.id) + '"') : '') +
    (defaults.fromTask ? button('Cancel','open-task','','secondary','data-id="' + escape(item.id) + '"') :
      button('Cancel','close')) + '<button class="button primary" type="submit">Save entry</button></footer></form>');
  const form = dialog.querySelector('#editor');
  form.todoDate = defaults.todoDate;
  form.fromTask = defaults.fromTask;
  form.entryPhotos = [...(draft.photos || [])];
  renderEntryPhotos(form);
  syncFields();
}
function syncFields() {
  const form = document.querySelector('#editor');
  if (!form) return;
  const kind = form.elements.kind.value;
  const canPlan = kind === 'task' || kind === 'project';
  const writing = kind === 'note' || kind === 'decision';
  dialog.classList.toggle('writing-dialog',writing);
  form.querySelector('#entry-body-title').textContent = kind === 'note' ? 'Note' : kind === 'decision' ? 'Decision' : 'Details';
  form.elements.body.placeholder = kind === 'note' ? 'Start writing…' : kind === 'decision' ?
    'Write the decision and what led to it…' : 'Notes, next steps, or decision rationale';
  form.querySelector('#project-field').hidden = kind === 'project';
  form.querySelector('#dates').hidden = !canPlan;
  form.querySelector('#flags').hidden = !canPlan;
  form.querySelector('#entry-photos').hidden = !canPlan;
  const project = kind === 'task' ? itemFor(form.elements.project.value) : null;
  if (project) form.elements.area.value = project.area;
  form.elements.area.disabled = Boolean(project);
  form.querySelector('#inherited-area').hidden = !project;
  form.querySelector('#task-icon-field').hidden = kind !== 'task';
  const area = areaFor(form.elements.area.value);
  const inherited = form.querySelector('[data-inherited-icon]');
  if (inherited) {
    inherited.innerHTML = icon(area ? areaIcon(area) : 'check') + 'Use area icon';
    const selected = form.elements.icon.value;
    form.querySelector('[data-task-icon-summary]').innerHTML = icon(selected || (area ? areaIcon(area) : 'check')) +
      (selected ? escape(iconLibrary[selected][0]) : 'Use area icon');
  }
}
function iconChoice(name,label,value) {
  return '<button type="button" class="icon-choice" data-action="pick-icon" data-id="' + name +
    '" title="' + escape(label) + '" aria-label="' + escape(label) + '" aria-pressed="' + (name === value) + '">' +
    icon(name || 'check') + '</button>';
}
function iconPicker(selected, inherit=false) {
  return '<fieldset class="area-icon-picker"><legend>Icon</legend><input type="hidden" name="icon" value="' + selected +
    '"><div class="chips icon-defaults">' + (inherit ?
    '<button type="button" class="icon-choice inherited-icon" data-inherited-icon data-action="pick-icon" data-id="" aria-pressed="' +
      !selected + '">' + icon('check') + 'Use area icon</button>' : '') +
    defaultIconIds.map(name => iconChoice(name,iconLibrary[name][0],selected)).join('') + '</div>' +
    '<div class="icon-picker-footer"><span data-icon-selection>' + iconSelection(selected) + '</span>' +
    '<button type="button" class="button quiet" data-action="toggle-icons" aria-expanded="false">More icons</button></div>' +
    '<div class="icon-library" hidden><div class="form-grid"><label>Search icons<input type="search" data-icon-search ' +
    'placeholder="Try crane, fracture, or childcare"></label><label>Category<select data-icon-category>' +
    options([['','All categories'],...iconCategories().map(label => [label,label])],'') + '</select></label></div>' +
    '<div class="icon-library-summary"><small data-icon-count role="status"></small>' +
    '<div class="icon-pagination" aria-label="Icon pages">' +
    button('Previous','previous-icons','','secondary') + button('Next','next-icons','','secondary') +
    '</div></div><div class="icon-results" data-icon-results></div></div></fieldset>';
}
const iconPageSize = 72;
let iconSearchIndex;
function normalizeIconSearch(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[._/-]+/g,' ').trim().replace(/\s+/g,' ');
}
function indexedIcons() {
  iconSearchIndex ||= Object.entries(iconLibrary).map(([id,[label,categories,keywords]]) => ({
    id,label,categories:categories.split(','),title:normalizeIconSearch(label),
    words:normalizeIconSearch([label,categories.replaceAll(',',' '),keywords].join(' ')).split(' '),
    custom:customIconIds.has(id)
  }));
  return iconSearchIndex;
}
function iconCategories() {
  return [...new Set(indexedIcons().flatMap(entry => entry.categories))].sort();
}
function iconSelection(name) {
  return name ? icon(name) + escape(iconLibrary[name][0]) : 'Inherited from the area';
}
function matchingIcons(query,category='') {
  const tokens = query ? query.split(' ') : [];
  const matches = indexedIcons().filter(entry => (!category || entry.categories.includes(category)) &&
    tokens.every(token => entry.words.some(word => word.startsWith(token))));
  if (!query) return matches;
  const rank = entry => entry.title === query ? 0 : entry.title.startsWith(query) ? 1 :
    entry.custom ? 2 : tokens.every(token => entry.words.includes(token)) ? 3 : 4;
  return matches.sort((a,b) => rank(a) - rank(b));
}
function searchIcons(picker,pageOffset=0) {
  const query = normalizeIconSearch(picker.querySelector('[data-icon-search]').value);
  const category = picker.querySelector('[data-icon-category]').value;
  const selected = picker.querySelector('[name="icon"]').value;
  if (!pageOffset || picker.iconMatches === undefined) picker.iconMatches = matchingIcons(query,category);
  const matches = picker.iconMatches;
  const pages = Math.max(1,Math.ceil(matches.length/iconPageSize));
  const page = pageOffset ? Math.min(pages-1,Math.max(0,picker.iconPage + pageOffset)) : 0;
  picker.iconPage = page;
  const start = page*iconPageSize;
  const pageIcons = matches.slice(start,start+iconPageSize);
  const results = picker.querySelector('[data-icon-results]');
  results.innerHTML = pageIcons.length ? pageIcons.map(({id,label}) =>
    '<div class="icon-result">' + iconChoice(id,label,selected) + '<small>' + escape(label) + '</small></div>').join('') :
    '<p class="description">No icons found.</p>';
  results.scrollTop = 0;
  picker.querySelector('[data-icon-count]').textContent = matches.length ?
    (start+1).toLocaleString() + '–' + (start+pageIcons.length).toLocaleString() + ' of ' + matches.length.toLocaleString() :
    '0 icons';
  picker.querySelector('[data-action="previous-icons"]').disabled = page === 0;
  picker.querySelector('[data-action="next-icons"]').disabled = page === pages-1;
  if (pageOffset) results.querySelector('button')?.focus({preventScroll:true});
}
function selectIcon(control) {
  const picker = control.closest('.area-icon-picker');
  const selected = control.dataset.id;
  if (selected && !validIcon(selected)) return;
  picker.querySelector('[name="icon"]').value = selected;
  picker.querySelector('[data-icon-selection]').innerHTML = iconSelection(selected);
  picker.querySelectorAll('[data-action="pick-icon"]').forEach(button => {
    button.setAttribute('aria-pressed',String(button.dataset.id === selected));
  });
  if (picker.closest('#task-icon-field')) syncFields();
}
function entryGallery(pictures, editable=false) {
  if (!pictures.length) return '';
  return '<div class="entry-gallery">' + pictures.map((picture,index) =>
    '<figure><img src="' + escape(picture.src) + '" alt="' + escape(picture.name) + '">' +
    '<figcaption>' + escape(picture.name) + (editable ?
      iconAction('Remove ' + picture.name,'remove-entry-photo','trash',String(index)) : '') +
    '</figcaption></figure>').join('') + '</div>';
}
function renderEntryPhotos(form) {
  form.querySelector('#entry-gallery').innerHTML = entryGallery(form.entryPhotos,true);
}
async function addEntryPhotos(form, files) {
  const input = form.querySelector('#entry-upload');
  const submit = form.querySelector('button[type="submit"]');
  const status = form.querySelector('#entry-photo-status');
  input.disabled = submit.disabled = true;
  status.hidden = false;
  status.textContent = 'Preparing pictures…';
  const errors = new Set();
  for (const file of files) {
    if (!validUpload(file)) { errors.add(uploadError); continue; }
    if (!form.isConnected || !dialog.open) return;
    const url = URL.createObjectURL(file);
    try {
      const picture = new Image();
      picture.src = url;
      await picture.decode();
      const canvas = document.createElement('canvas');
      const resize = limit => {
        const scale = Math.min(1,limit / Math.max(picture.naturalWidth,picture.naturalHeight));
        canvas.width = Math.max(1,Math.round(picture.naturalWidth * scale));
        canvas.height = Math.max(1,Math.round(picture.naturalHeight * scale));
        canvas.getContext('2d').drawImage(picture,0,0,canvas.width,canvas.height);
      };
      resize(1440);
      let src = canvas.toDataURL('image/webp',0.8);
      if (src.length > 270000) {
        resize(960);
        src = canvas.toDataURL('image/webp',0.7);
      }
      if (!validPhoto(src)) throw new Error('Picture encoding failed');
      form.entryPhotos.push({name:file.name,src});
    } catch {
      errors.add('Could not open ' + file.name + '.');
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  if (!form.isConnected || !dialog.open) return;
  renderEntryPhotos(form);
  input.disabled = submit.disabled = false;
  status.hidden = !errors.size;
  status.textContent = [...errors].join(' ');
}
function photoImage(kind, style='') {
  return '<img class="' + style + '" src="' + escape(photos[kind]) + '" alt="">';
}
function photoControls(kind) {
  const label = photoLabels[kind].toLowerCase();
  const action = photos[kind] ? 'Change ' : 'Add ';
  return '<div class="photo-controls">' +
    button(action + label,'choose-photo','photo','secondary','data-id="' + kind + '"') +
    (photos[kind] ? iconAction('Remove ' + label,'clear-photo','trash',kind) : '') +
    '<input type="file" id="photo-' + kind + '" data-photo="' + kind + '" accept="' + photoTypes +
    '" aria-label="' + photoLabels[kind] + '" hidden></div>';
}
function profilePanel() {
  const preview = '<div class="profile-preview">' +
    (photos.cover ? photoImage('cover','profile-cover') : '') +
    '<span class="avatar profile-avatar" aria-hidden="true">' + (photos.avatar ? photoImage('avatar') : escape(avatarInitial())) +
    '</span></div><div class="profile-photo-actions">' + photoControls('avatar') + photoControls('cover') +
    '</div><label class="banner-choice"><input type="checkbox" class="check" id="use-cover-banner"' +
    (state.appearance.useCoverBanner ? ' checked' : '') + '> Show cover photo on the workspace banner</label>';
  return panel('Profile','photo',preview);
}
function savePhoto(kind,value) {
  if (window.vindeltonAccounts?.ownsWorkspace()) {
    if (!window.vindeltonAccounts.persist(state,{...photos,[kind]:value})) return false;
  } else try {
    if (value) localStorage.setItem(photoKeys[kind],value);
    else localStorage.removeItem(photoKeys[kind]);
  } catch {
    flash('Could not save the photo. Browser storage may be full or disabled.');
    return false;
  }
  photos[kind] = value;
  if (view === 'settings' || view === 'overview') render();
  else document.querySelector('#sidebar-avatar').innerHTML = photos.avatar ? photoImage('avatar') : escape(avatarInitial());
  document.querySelector('[data-action="choose-photo"][data-id="' + kind + '"]')?.focus();
  flash(photoLabels[kind] + (value ? ' saved.' : ' removed.'));
  return true;
}
const photoRequests = {avatar:0,cover:0};
let photoCrop;

async function choosePhoto(kind,file) {
  const request = ++photoRequests[kind];
  if (!validUpload(file)) {
    flash(uploadError);
    return;
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (request === photoRequests[kind] && view === 'settings' && !dialog.open) {
      openPhotoCrop(kind,image,url);
      return;
    }
  } catch {
    if (request === photoRequests[kind]) flash('This photo could not be opened.');
  }
  URL.revokeObjectURL(url);
}

function openPhotoCrop(kind,image,url) {
  const isAvatar = kind === 'avatar';
  const width = isAvatar ? 384 : 1280;
  const height = isAvatar ? 384 : 360;
  openDialog('Crop ' + photoLabels[kind].toLowerCase(),
    '<form id="crop-editor" class="editor"><p class="description" id="crop-help">Drag the photo or use the arrow keys to position it. Use Zoom to crop closer.</p>' +
    '<div class="crop-frame' + (isAvatar ? ' crop-avatar' : '') + '" tabindex="0" autofocus ' +
    'aria-label="Crop preview" aria-describedby="crop-help"><canvas width="' + width + '" height="' + height +
    '" aria-hidden="true"></canvas></div>' +
    '<label class="crop-zoom">Zoom<input id="crop-zoom" type="range" min="1" max="5" step="0.05" value="1"></label>' +
    '<p class="description" id="crop-error" role="alert" hidden></p><footer>' +
    button('Reset crop','reset-crop','','quiet') + button('Cancel','close') +
    '<button type="submit" class="button primary">Save photo</button></footer></form>');
  const frame = dialog.querySelector('.crop-frame');
  const canvas = frame.querySelector('canvas');
  photoCrop = {kind,image,url,canvas,width,height,zoom:1,x:image.naturalWidth/2,y:image.naturalHeight/2};
  drawCrop();
  frame.addEventListener('pointerdown',event => {
    if (!event.isPrimary || event.button !== 0) return;
    frame.focus({preventScroll:true});
    frame.setPointerCapture(event.pointerId);
    photoCrop.drag = {id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  frame.addEventListener('pointermove',event => {
    const drag = photoCrop?.drag;
    if (drag?.id !== event.pointerId) return;
    moveCrop(frame,event.clientX-drag.x,event.clientY-drag.y);
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
  frame.addEventListener('lostpointercapture',() => {
    if (photoCrop?.canvas === canvas) photoCrop.drag = null;
  });
  frame.addEventListener('keydown',event => {
    const direction = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
    if (!Array.isArray(direction)) return;
    event.preventDefault();
    const step = event.shiftKey ? 32 : 8;
    moveCrop(frame,direction[0]*step,direction[1]*step);
  });
}

function cropScale(crop) {
  return Math.max(crop.width/crop.image.naturalWidth,crop.height/crop.image.naturalHeight)*crop.zoom;
}
function drawCrop() {
  const crop = photoCrop;
  const scale = cropScale(crop);
  const sourceWidth = Math.min(crop.image.naturalWidth,crop.width/scale);
  const sourceHeight = Math.min(crop.image.naturalHeight,crop.height/scale);
  const halfWidth = sourceWidth/2;
  const halfHeight = sourceHeight/2;
  crop.x = Math.max(halfWidth,Math.min(crop.image.naturalWidth-halfWidth,crop.x));
  crop.y = Math.max(halfHeight,Math.min(crop.image.naturalHeight-halfHeight,crop.y));
  const context = crop.canvas.getContext('2d');
  context.clearRect(0,0,crop.width,crop.height);
  context.drawImage(crop.image,crop.x-halfWidth,crop.y-halfHeight,sourceWidth,sourceHeight,0,0,crop.width,crop.height);
}
function moveCrop(frame,dx,dy) {
  const bounds = frame.getBoundingClientRect();
  const scale = cropScale(photoCrop);
  photoCrop.x -= dx*photoCrop.width/(bounds.width*scale);
  photoCrop.y -= dy*photoCrop.height/(bounds.height*scale);
  drawCrop();
}
function resetCrop() {
  photoCrop.zoom = 1;
  photoCrop.x = photoCrop.image.naturalWidth/2;
  photoCrop.y = photoCrop.image.naturalHeight/2;
  dialog.querySelector('#crop-zoom').value = 1;
  drawCrop();
}

dialog.addEventListener('close',() => {
  delete dialog.dataset.todoDay;
  if (dialog.open || !photoCrop) return;
  const {kind,url} = photoCrop;
  URL.revokeObjectURL(url);
  photoCrop = undefined;
  document.querySelector('[data-action="choose-photo"][data-id="' + kind + '"]')?.focus();
});
function settingsPage() {
  const account = window.vindeltonAccounts?.settings() || {};
  return heading('Settings','Customize your Focus Desk workspace.',account.actions) +
    (account.notice || '') + profilePanel() + (account.information || '') +
    '<div class="settings-panel">' + panel('Appearance','settings','<div class="settings-section form-grid">' +
      '<label>Color theme<select id="appearance-theme">' + options(Object.entries(themeColors),state.appearance.theme) + '</select></label>' +
      '<label>Display mode<select id="appearance-mode">' + options(Object.entries(appearanceModes),state.appearance.mode) + '</select></label></div>') +
    '</div><div class="settings-panel" id="manage-areas">' + panel('Areas of focus','target',
      state.areas.length ? '<p id="area-reorder-help" class="area-reorder-help">Drag the handle to reorder. With the handle focused, use the Up and Down keys.</p>' +
        '<ul class="rows">' + state.areas.map(area =>
        '<li class="row area-setting" data-area-row="' + area.id + '">' +
        '<button type="button" class="icon-button area-grip" data-grip="' + area.id +
        '" aria-label="Reorder ' + escape(area.label) + '" aria-describedby="area-reorder-help">' + icon('grip') + '</button>' +
        '<span class="area-nav-icon" style="--area:' + area.color + '">' + icon(areaIcon(area)) + '</span>' +
        '<strong class="settings-area-name">' + escape(area.label) + '</strong><code>' + area.color.toUpperCase() + '</code>' +
        iconAction('Edit ' + area.label,'edit-area','edit',area.id) +
        iconAction('Remove ' + area.label,'remove-area','trash',area.id) + '</li>').join('') + '</ul>' :
        '<p class="quiet-text">No focus areas. Add one to organize your entries.</p>',
      button('Add area','add-area','plus','quiet')) + '</div>' + legalFooter();
}
function areaEditor(area) {
  const color = area?.color || areaColors[0];
  openDialog(area ? 'Edit focus area' : 'New focus area',
    '<form id="area-editor" class="editor" data-id="' + escape(area?.id || '') + '">' +
    '<label>Name<input name="label" required maxlength="70" autofocus value="' + escape(area?.label) + '"></label>' +
    '<div class="form-grid"><label>Color picker<input type="color" id="area-color-picker" value="' + color + '"></label>' +
    '<label>Hex color<input id="area-hex" name="color" value="' + color.toUpperCase() +
    '" required maxlength="7" pattern="#[0-9A-Fa-f]{6}" placeholder="#5147C1"></label></div>' +
    iconPicker(areaIcon(area)) + '<fieldset class="color-presets"><legend>Preset colors</legend><div class="chips">' +
    areaColors.map(value => '<button class="color-swatch" type="button" data-action="area-color" data-id="' +
      value + '" style="--swatch:' + value + '" aria-label="Set color to ' + value + '"></button>').join('') +
    '</div></fieldset><footer>' + button('Cancel','close') +
    '<button class="button primary" type="submit">Save area</button></footer></form>');
}
function moveArea(id,targetId) {
  const areas = [...state.areas];
  const from = areas.findIndex(area => area.id === id);
  const to = areas.findIndex(area => area.id === targetId);
  if (from < 0 || to < 0 || from === to) return;
  const [area] = areas.splice(from,1);
  areas.splice(to,0,area);
  if (save({...state,areas})) {
    render();
    main.querySelector('[data-grip="' + id + '"]')?.focus({preventScroll:true});
    flash(area.label + ' moved to position ' + (to + 1) + ' of ' + areas.length + '.');
  }
}
let areaDrag;
main.addEventListener('keydown',event => {
  const id = event.target.dataset.grip;
  if (!id || !['ArrowUp','ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  const index = state.areas.findIndex(area => area.id === id);
  const target = state.areas[index + (event.key === 'ArrowUp' ? -1 : 1)];
  if (target) moveArea(id,target.id);
});
main.addEventListener('pointerdown',event => {
  const handle = event.target.closest('[data-grip]');
  if (!handle || event.button !== 0 || !event.isPrimary) return;
  areaDrag = {handle,id:event.pointerId,row:handle.closest('[data-area-row]'),target:null};
  handle.setPointerCapture(event.pointerId);
});
main.addEventListener('pointermove',event => {
  if (areaDrag?.id !== event.pointerId) return;
  const {row,target} = areaDrag;
  const underPointer = document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-area-row]');
  row.classList.add('area-dragging');
  target?.classList.remove('drop-before','drop-after');
  areaDrag.target = underPointer;
  if (!underPointer || underPointer === row) return;
  const rows = [...row.parentElement.children];
  underPointer.classList.add(rows.indexOf(row) < rows.indexOf(underPointer) ? 'drop-after' : 'drop-before');
});
function finishAreaDrag(event) {
  if (areaDrag?.id !== event.pointerId) return;
  const {row,target} = areaDrag;
  areaDrag = undefined;
  row.classList.remove('area-dragging');
  target?.classList.remove('drop-before','drop-after');
  if (event.type === 'pointerup' && target) moveArea(row.dataset.areaRow,target.dataset.areaRow);
}
main.addEventListener('pointerup',finishAreaDrag);
main.addEventListener('pointercancel',finishAreaDrag);
main.addEventListener('lostpointercapture',finishAreaDrag);

function removeArea(area) {
  const total = state.items.filter(item => item.area === area.id).length;
  openDialog('Remove focus area','<div class="editor"><p class="description">Remove “' + escape(area.label) + '”?' +
    (total ? ' The ' + total + (total === 1 ? ' entry' : ' entries') + ' in this area will stay in your workspace without an area.' : '') +
    '</p><footer>' + button('Cancel','close') + button('Remove area','confirm-area-remove','','danger','data-id="' + area.id + '"') +
    '</footer></div>');
}
function flushWeekNote() {
  if (!pendingWeekSave) return true;
  clearTimeout(noteTimer);
  const {date,value} = pendingWeekSave;
  if (!save({...state,weeks:{...state.weeks,[date]:value}})) return false;
  pendingWeekSave = undefined;
  return true;
}
function removeItem(id) {
  const item = itemFor(id);
  if (!item) return;
  const linked = state.items.some(entry => entry.project === id);
  const task = item.kind === 'task';
  const label = task ? 'Permanently delete task' : 'Delete entry';
  openDialog(label,'<div class="editor"><p class="description">' + (task ? 'Permanently delete' : 'Delete') + ' “' +
    escape(item.title) + '”?' + (task ? ' This removes the task and all its planned to-do dates. This action is irreversible.' : '') +
    (linked ? ' Linked entries will stay in your workspace and lose their project link.' : '') + '</p><footer>' +
    button('Cancel','close','','secondary','autofocus') +
    button(label,'confirm-delete','','danger','data-id="' + escape(id) + '"') + '</footer></div>');
}

document.addEventListener('click',event => {
  const control = event.target.closest('button[data-view],button[data-action]');
  if (!control) return;
  if (control.dataset.view) { navigate(control.dataset.view); return; }
  if (!flushWeekNote()) return;
  const {action,id} = control.dataset;
  const item = itemFor(id);
  switch (action) {
    case 'toggle-sidebar': {
      if (mobileLayout.matches) break;
      const collapsed = document.body.classList.toggle('sidebar-collapsed');
      document.querySelector(collapsed ? '.sidebar-show' : '.sidebar-hide').focus({preventScroll:true});
      break;
    }
    case 'open-mobile-menu':
      if (mobileLayout.matches && !mobileMenu.open) {
        mobileMenu.showModal();
        mobileMenuButton.setAttribute('aria-expanded','true');
      }
      break;
    case 'close-mobile-menu': mobileMenu.close(); break;
    case 'open-week': navigate('week'); break;
    case 'pick-date': {
      const field = control.closest('.date-field-input');
      const picker = field.querySelector('.native-date-picker');
      picker.value = parseDayFirst(field.querySelector('[data-day-first]').value) || '';
      if (picker.showPicker) picker.showPicker();
      else picker.focus();
      break;
    }
    case 'new-note': editor(null,{kind:filter === 'decision' ? 'decision' : 'note'},['note','decision']); break;
    case 'new-template-entry': editor(null,{},Object.keys(kinds)); break;
    case 'new-task': editor(null,{kind:'task'}); break;
    case 'new-project':
      editor(null,{kind:'project',area:view === 'projects' ? selectedProjectArea || '' : ''});
      break;
    case 'project-area': {
      const allAreas = control.hasAttribute('data-all-areas');
      selectedProjectArea = allAreas ? null : id;
      render();
      const selected = main.querySelector('.project-area-picker [aria-pressed="true"]');
      selected?.focus({preventScroll:true});
      break;
    }
    case 'group-projects-by-area':
      groupProjectsByArea = !groupProjectsByArea;
      render();
      main.querySelector('.project-group-toggle')?.focus({preventScroll:true});
      break;
    case 'deadline-kind':
      deadlineKind = id;
      render();
      main.querySelector('[data-action="deadline-kind"][aria-pressed="true"]')?.focus({preventScroll:true});
      break;
    case 'new-area': editor(null,{area:view}); break;
    case 'open-project':
      if (item?.kind === 'project') {
        if (dialog.open) dialog.close();
        openProjectId = item.id;
        render();
        main.focus();
        window.scrollTo(0,0);
      }
      break;
    case 'back-project': openProjectId = ''; render(); main.focus(); break;
    case 'matrix-kind':
      matrixKind = id;
      render();
      document.querySelector('[data-action="matrix-kind"][data-id="' + id + '"]').focus();
      break;
    case 'open-task': if (item?.kind === 'task') openTask(item); break;
    case 'edit': if (item) editor(item,{fromTask:control.hasAttribute('data-from-task')}); break;
    case 'link-task': if (item) editor(null,{area:item.area,project:item.id}); break;
    case 'calendar-view':
      calendarView = id;
      render();
      main.querySelector('[data-action="calendar-view"][data-id="' + id + '"]')?.focus();
      break;
    case 'calendar-day': showTodoDay(id); break;
    case 'calendar-month':
      calendarView = 'month';
      setCalendarDate(id);
      main.querySelector('.week-range')?.focus();
      break;
    case 'add-todo': showTodoPicker(id); break;
    case 'new-todo':
      if (validDate(id)) editor(null,{todoDate:id});
      break;
    case 'pick-todo': if (item) addTodo(item,control.dataset.date); break;
    case 'edit-todo': if (item) editTodo(item,control.dataset.date,control.hasAttribute('data-from-task')); break;
    case 'remove-todo':
      if (item) changeTodoDate(item,control.dataset.date,'',control.hasAttribute('data-from-task'));
      break;
    case 'toggle-icons': {
      const picker = control.closest('.area-icon-picker');
      const library = picker.querySelector('.icon-library');
      library.hidden = !library.hidden;
      control.textContent = library.hidden ? 'More icons' : 'Fewer icons';
      control.setAttribute('aria-expanded',String(!library.hidden));
      if (!library.hidden) {
        searchIcons(picker);
        library.querySelector('[data-icon-search]').focus();
      }
      break;
    }
    case 'previous-icons':
    case 'next-icons':
      searchIcons(control.closest('.area-icon-picker'),action === 'next-icons' ? 1 : -1);
      break;
    case 'pick-icon': selectIcon(control); break;
    case 'remove-entry-photo': {
      const form = dialog.querySelector('#editor');
      form.entryPhotos.splice(Number(id),1);
      renderEntryPhotos(form);
      form.querySelector('#entry-upload').focus();
      break;
    }
    case 'close': dialog.close(); break;
    case 'filter': filter = id; render(); main.focus(); break;
    case 'previous': moveCalendar(-1); break;
    case 'next': moveCalendar(1); break;
    case 'current': moveCalendar(0); break;
    case 'save-week': flash('Weekly note saved.'); break;
    case 'template': {
      const template = templates[Number(id)];
      editor(null,{kind:template.kind,area:areaFor(template.area)?.id || '',
        body:template.prompt.split('\n').join('\n\n')},Object.keys(kinds));
      break;
    }
    case 'toggle-mode': {
      const mode = isDarkMode() ? 'light' : 'dark';
      if (save({...state,appearance:{...state.appearance,mode}})) {
        renderAppearance();
        const modeField = document.querySelector('#appearance-mode');
        if (modeField) modeField.value = mode;
      }
      break;
    }
    case 'reset-crop': resetCrop(); break;
    case 'choose-photo': document.querySelector('#photo-' + id).click(); break;
    case 'clear-photo':
      photoRequests[id]++;
      savePhoto(id,'');
      break;
    case 'manage-areas':
      navigate('settings');
      document.querySelector('#manage-areas').scrollIntoView();
      document.querySelector('[data-action="add-area"]').focus();
      break;
    case 'add-area': areaEditor(); break;
    case 'edit-area': if (areaFor(id)) areaEditor(areaFor(id)); break;
    case 'remove-area': if (areaFor(id)) removeArea(areaFor(id)); break;
    case 'area-color':
      document.querySelector('#area-hex').value = id.toUpperCase();
      document.querySelector('#area-color-picker').value = id;
      break;
    case 'confirm-area-remove': {
      const areas = state.areas.filter(area => area.id !== id);
      const items = state.items.map(entry => entry.area === id ? {...entry,area:''} : entry);
      if (save({...state,areas,items})) { dialog.close(); render(); flash('Area removed.'); }
      break;
    }
    case 'delete': removeItem(id); break;
    case 'confirm-delete': {
      const remaining = state.items.filter(entry => entry.id !== id)
        .map(entry => entry.project === id ? {...entry,project:''} : entry);
      if (save({...state,items:remaining})) {
        if (openProjectId === id) openProjectId = '';
        dialog.close(); render(); flash(item?.kind === 'task' ? 'Task permanently deleted.' : 'Entry deleted.');
      }
      break;
    }
  }
});
dialog.addEventListener('keydown',event => {
  if (event.key === 'Enter' && event.target.hasAttribute('data-icon-search')) event.preventDefault();
});
document.addEventListener('input',event => {
  if (event.target.hasAttribute('data-day-first')) event.target.setCustomValidity('');
  if (event.target.id === 'todo-search') filterTodoPicker(event.target);
  if (event.target.hasAttribute('data-icon-search')) searchIcons(event.target.closest('.area-icon-picker'));
  if (event.target.id === 'crop-zoom' && photoCrop) {
    photoCrop.zoom = Number(event.target.value);
    drawCrop();
  }
  if (event.target.id === 'area-color-picker') document.querySelector('#area-hex').value = event.target.value.toUpperCase();
  if (event.target.id === 'area-hex' && hexColor.test(event.target.value)) {
    document.querySelector('#area-color-picker').value = event.target.value;
  }
  if (event.target.id === 'week-note') {
    pendingWeekSave = {date:week,value:event.target.value};
    clearTimeout(noteTimer);
    noteTimer = setTimeout(flushWeekNote,500);
  }
});
document.addEventListener('change',event => {
  const control = event.target;
  if (control.dataset.photo) {
    const file = control.files[0];
    control.value = '';
    if (file) void choosePhoto(control.dataset.photo,file);
    return;
  }
  if (control.id === 'project-list-sort' || control.id === 'project-sort' || control.id === 'group-project-tasks') {
    if (control.id === 'project-list-sort') projectListSort = control.value;
    else if (control.id === 'project-sort') projectSort = control.value;
    else groupProjectTasks = control.checked;
    render();
    document.getElementById(control.id).focus();
    return;
  }
  if (control.id === 'use-cover-banner') {
    if (!save({...state,appearance:{...state.appearance,useCoverBanner:control.checked}})) {
      control.checked = state.appearance.useCoverBanner;
    }
    return;
  }
  if (control.id === 'entry-upload') {
    const files = [...control.files];
    control.value = '';
    if (files.length) void addEntryPhotos(control.form,files);
    return;
  }
  if (control.hasAttribute('data-icon-category')) searchIcons(control.closest('.area-icon-picker'));
  if (control.name === 'kind' || control.name === 'project' || control.name === 'area') syncFields();
  if (control.matches('.native-date-picker')) {
    const input = control.parentElement.querySelector('[data-day-first]');
    input.value = control.value ? dateText(control.value) : '';
    input.setCustomValidity('');
    if (input.id === 'date-week-date' && input.value) jumpToDate(input);
    return;
  }
  if (control.id === 'appearance-theme' || control.id === 'appearance-mode') {
    const key = control.id === 'appearance-theme' ? 'theme' : 'mode';
    if (save({...state,appearance:{...state.appearance,[key]:control.value}})) {
      render(); document.getElementById(control.id).focus();
    } else control.value = state.appearance[key];
    return;
  }
  if (control.dataset.todoCheck) {
    toggleTodo(control);
    return;
  }
  if (!control.dataset.check) return;
  const item = itemFor(control.dataset.check);
  if (!item || !flushWeekNote()) { control.checked = !control.checked; return; }
  if (!update({...item,status:control.checked ? 'done' : 'active',updated:new Date().toISOString()})) {
    control.checked = !control.checked;
    return;
  }
  render();
  if (!dialog.open) {
    const replacement = [...main.querySelectorAll('[data-check]')].find(input => input.dataset.check === item.id);
    (replacement || main).focus();
  }
  flash(control.checked ? 'Task completed.' : 'Task reopened.');
});
document.addEventListener('submit',event => {
  if (event.target.id === 'calendar-jump') {
    event.preventDefault();
    jumpToDate(event.target.elements['week-date']);
    return;
  }
  if (event.target.id === 'todo-date-editor') {
    event.preventDefault();
    const data = new FormData(event.target);
    const item = itemFor(data.get('entry'));
    const date = readDateField(event.target.elements.date);
    if (item && date && flushWeekNote()) changeTodoDate(item,data.get('original'),date,event.target.hasAttribute('data-from-task'));
    return;
  }
  if (event.target.id === 'crop-editor' && photoCrop) {
    event.preventDefault();
    const {kind,canvas} = photoCrop;
    if (savePhoto(kind,canvas.toDataURL('image/webp',0.85))) dialog.close();
    else {
      const error = dialog.querySelector('#crop-error');
      error.textContent = 'The photo could not be saved. Check your browser storage and try again.';
      error.hidden = false;
    }
    return;
  }
  if (event.target.id === 'area-editor') {
    event.preventDefault();
    const form = event.target;
    const label = form.elements.label.value.trim();
    const color = form.elements.color.value.toLowerCase();
    if (!label || !hexColor.test(color)) { flash('Enter a name and a six-digit hex color.'); return; }
    const current = areaFor(form.dataset.id);
    if (state.areas.some(area => area.id !== current?.id && area.label.toLowerCase() === label.toLowerCase())) {
      flash('An area with this name already exists.');
      return;
    }
    const area = {id:current?.id || 'area-' + crypto.randomUUID(),label,color,icon:form.elements.icon.value};
    const areas = current ? state.areas.map(entry => entry.id === area.id ? area : entry) : [...state.areas,area];
    if (save({...state,areas})) { dialog.close(); render(); flash('Area saved.'); }
    return;
  }
  if (event.target.id !== 'editor') return;
  event.preventDefault();
  const form = event.target;
  if (form.querySelector('button[type="submit"]').disabled) return;
  const fields = new FormData(form);
  const title = fields.get('title').trim();
  form.elements.title.setCustomValidity('');
  if (!title) {
    form.elements.title.setCustomValidity('Enter a title.');
    form.elements.title.reportValidity();
    form.elements.title.addEventListener('input',() => form.elements.title.setCustomValidity(''),{once:true});
    return;
  }
  const current = itemFor(form.dataset.id);
  const id = current?.id || crypto.randomUUID();
  const kind = fields.get('kind');
  const canPlan = kind === 'task' || kind === 'project';
  const due = canPlan ? readDateField(form.elements.due) : '';
  if (due === null) return;
  const project = kind === 'project' ? null : itemFor(fields.get('project'));
  const area = kind === 'task' && project ? project.area : areaFor(fields.get('area'))?.id || '';
  const pictures = canPlan ? form.entryPhotos : [];
  const todos = current?.todos || (form.todoDate ? [{date:form.todoDate,done:false}] : []);
  const selectedIcon = kind === 'task' && fields.get('icon');
  if (!update({id,title,kind,due,...(canPlan && todos.length ? {todos} : {}),...(validIcon(selectedIcon) ? {icon:selectedIcon} : {}),status:fields.get('status'),body:fields.get('body'),area,project:project?.id || '',
    ...(pictures.length ? {photos:pictures} : {}),urgent:canPlan && fields.has('urgent'),
    important:canPlan && fields.has('important'),updated:new Date().toISOString()})) {
    const error = form.querySelector('#entry-save-error');
    error.textContent = pictures.length ? 'Could not save. Browser storage may be full. Try removing a picture.' :
      'Could not save. Browser storage may be full or disabled.';
    error.hidden = false;
    return;
  }

  if (form.todoDate || form.fromTask) {
    render();
    if (form.fromTask) openTask(itemFor(id));
    else showTodoDay(form.todoDate);
    return;
  }
  dialog.close();
  render();
  flash(current ? 'Changes saved.' : 'Entry saved.');
});
mobileMenu.addEventListener('close',() => mobileMenuButton.setAttribute('aria-expanded','false'));
mobileMenu.addEventListener('click',event => {
  if (event.target !== mobileMenu) return;
  const {left,right,top,bottom} = mobileMenu.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) mobileMenu.close();
});
mobileLayout.addEventListener('change',event => {
  if (!event.matches && mobileMenu.open) mobileMenu.close();
});
deviceDark.addEventListener('change',renderAppearance);
window.addEventListener('pagehide',flushWeekNote);
window.addEventListener('storage',event => {
  if (window.vindeltonAccounts?.ownsWorkspace()) return;
  const photo = Object.keys(photoKeys).find(kind => photoKeys[kind] === event.key);
  if (photo) {
    photos[photo] = readPhoto(photo);
    if (view === 'settings' || view === 'overview') render();
    else document.querySelector('#sidebar-avatar').innerHTML = photos.avatar ? photoImage('avatar') : escape(avatarInitial());
    return;
  }
  if (event.key !== storageKey || event.newValue === null) return;
  try {
    state = validate(JSON.parse(event.newValue));
    if (!areaFor(view) && !Object.hasOwn(views,view) && view !== 'settings') view = 'overview';
    if (!itemFor(openProjectId)) openProjectId = '';
    if (!pendingWeekSave) render();
  } catch { flash('Changes from another tab could not be read.'); }
});
const desktopSidebar = document.querySelector('.sidebar');
desktopSidebar.id = 'desktop-sidebar';
const sidebarBrand = desktopSidebar.querySelector('.brand');
const sidebarHeader = document.createElement('div');
sidebarHeader.className = 'sidebar-header';
sidebarBrand.before(sidebarHeader);
sidebarHeader.append(sidebarBrand);
sidebarHeader.insertAdjacentHTML('beforeend',
  '<button type="button" class="icon-button sidebar-hide" data-action="toggle-sidebar" aria-label="Hide sidebar" aria-controls="desktop-sidebar" aria-expanded="true" title="Hide sidebar">' +
  icon('sidebar') + '</button>');
main.insertAdjacentHTML('beforebegin','<div class="sidebar-reopen">' +
  button('Show sidebar','toggle-sidebar','sidebar','secondary sidebar-show','aria-controls="desktop-sidebar" aria-expanded="false"') + '</div>');
document.querySelectorAll('[data-icon]').forEach(element => { element.insertAdjacentHTML('afterbegin',icon(element.dataset.icon)); });
render();
