'use strict';

const calendarViews = {week:'Week',month:'Month',year:'Year'};
const weekdays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const monthName = new Intl.DateTimeFormat('en',{month:'long',timeZone:'UTC'});
const monthYear = new Intl.DateTimeFormat('en',{month:'long',year:'numeric',timeZone:'UTC'});
const calendarMin = '0002-01-01';
const calendarMax = '9998-12-31';
let calendarView = 'week';

function dateAt(year,month,day=1) {
  return [String(year).padStart(4,'0'),String(month).padStart(2,'0'),String(day).padStart(2,'0')].join('-');
}
function monthGrid(date) {
  const first = date.slice(0,7) + '-01';
  const start = monday(first);
  const length = 7 * Math.ceil(((new Date(first).getUTCDay()+6)%7 + daysInMonth(first))/7);
  return Array.from({length},(_,i) => addDays(start,i));
}
function daysInMonth(date) {
  const year = Number(date.slice(0,4));
  const leap = year%4 === 0 && (year%100 !== 0 || year%400 === 0);
  return [31,leap ? 29 : 28,31,30,31,30,31,31,30,31,30,31][Number(date.slice(5,7))-1];
}
function shiftMonth(date,amount) {
  const index = Number(date.slice(0,4))*12 + Number(date.slice(5,7))-1 + amount;
  const year = Math.floor(index/12);
  const month = index-year*12+1;
  const first = dateAt(year,month);
  return dateAt(year,month,Math.min(Number(date.slice(8)),daysInMonth(first)));
}
function setCalendarDate(date) {
  if (!validDate(date) || date < calendarMin || date > calendarMax) return;
  selectedDate = date;
  week = monday(date);
  render();
}
function calendarEvents() {
  const events = new Map();
  for (const item of state.items) {
    if (!actionable(item)) continue;
    const todos = new Map((item.todos || []).map(todo => [todo.date,todo]));
    for (const date of new Set([item.due,...todos.keys()])) {
      if (!date) continue;
      if (!events.has(date)) events.set(date,[]);
      events.get(date).push({item,due:item.due === date,todo:todos.get(date)});
    }
  }
  return events;
}
function nextTodoDate(item) {
  return (item.todos || []).map(todo => todo.date).filter(date => date >= today()).sort()[0];
}
function todoHistory(todos,taskId='',showPast=false) {
  const current = today();
  const upcoming = todos.filter(todo => todo.date >= current).sort((a,b) => a.date.localeCompare(b.date));
  const past = todos.filter(todo => todo.date < current).sort((a,b) => b.date.localeCompare(a.date));
  const taskLink = 'data-id="' + escape(taskId) + '" data-from-task';
  const dates = list => '<ul class="todo-history">' + list.map(todo => '<li><time datetime="' + todo.date + '">' +
    dateText(todo.date) + '</time><span class="todo-history-actions"><small>' + (todo.done ? 'Checked off' : 'Open') +
    '</small>' + (taskId ? button('Change','edit-todo','edit','quiet',taskLink + ' data-date="' + todo.date +
      '" aria-label="Change to-do date for ' + dateText(todo.date) + '"') : '') + '</span></li>').join('') + '</ul>';
  return '<section class="todo-history-panel" aria-label="Planned to-do dates"><div class="todo-history-heading"><strong>Planned to-do dates</strong>' +
    (taskId ? button('Add date','edit-todo','plus','quiet',taskLink) : '') + '</div>' +
    (upcoming.length ? dates(upcoming) : '<small>No upcoming to-do dates.</small>') +
    (past.length ? '<details' + (showPast ? ' open' : '') + '><summary>Past dates (' + past.length + ')</summary>' + dates(past) + '</details>' : '') + '</section>';
}
function calendar() {
  const period = calendarViews[calendarView];
  const last = addDays(week,6);
  const title = calendarView === 'week' ? dateText(week) + ' – ' + dateText(last) :
    calendarView === 'month' ? monthYear.format(new Date(selectedDate)) : selectedDate.slice(0,4);
  const events = calendarEvents();
  const currentDate = today();
  return heading('Calendar','Plan what to work on each day and keep track of deadlines.') +
    '<div class="calendar-toolbar"><div class="toolbar" role="group" aria-label="Calendar view">' +
    Object.entries(calendarViews).map(([key,label]) => button(label,'calendar-view','','secondary',
      'data-id="' + key + '" aria-pressed="' + (calendarView === key) + '"')).join('') + '</div>' +
    '<form class="calendar-jump" id="calendar-jump">' +
    dateField('week-date','Jump to date',selectedDate,{required:true,min:calendarMin,max:calendarMax}) +
    '<button type="submit" class="button secondary">Go</button></form></div>' +
    '<div class="calendar-period"><h2 class="week-range" tabindex="-1">' + title + '</h2>' +
    '<div class="calendar-period-controls" role="group" aria-label="Browse dates">' +
    button('Previous ' + period.toLowerCase(),'previous','','quiet') +
    button('Today','current','','primary') + button('Next ' + period.toLowerCase(),'next','','quiet') + '</div></div>' +
    (calendarView === 'week' ? weekCalendar(events,currentDate) :
      calendarView === 'month' ? monthCalendar(events,currentDate) : yearCalendar(events,currentDate));
}
function weekCalendar(events,currentDate) {
  const days = Array.from({length:7},(_,i) => addDays(week,i));
  const unscheduled = nextActions().filter(item => !(item.todos || []).some(todo => todo.date >= currentDate && !todo.done));
  return '<div class="week-grid">' + days.map((date,index) => {
    const isToday = date === currentDate;
    return '<section class="day weekly-day weekday-' + index + (isToday ? ' today' : '') + '"><h2><time datetime="' +
      date + '"' + (isToday ? ' aria-current="date"' : '') + '>' + dayText(date) + '</time>' +
      (isToday ? '<span class="today-badge">Today</span>' : '') + '</h2>' +
      dayTodos(date,events.get(date) || []) + '</section>';
  }).join('') + '</div><section class="week-note"><h2><label for="week-note">Weekly focus and review</label></h2>' +
    '<textarea id="week-note" rows="3" placeholder="Priorities, progress, and adjustments">' + escape(state.weeks[week] || '') +
    '</textarea>' + button('Save weekly note','save-week') + '</section><div class="section-head"><h2>Next actions without an upcoming to-do</h2></div>' +
    '<section class="panel">' + (unscheduled.length ? rows(unscheduled) : '<p class="quiet-text">All next actions have an upcoming to-do.</p>') + '</section>';
}
function dayTodos(date,entries) {
  const sorted = [...entries].sort((a,b) => Number(Boolean(b.todo))-Number(Boolean(a.todo)));
  return (sorted.length ? '<ul class="rows calendar-rows">' +
    sorted.map(entry => row(entry.item,false,entry)).join('') + '</ul>' :
    '<p class="quiet-text">Nothing scheduled</p>') +
    '<div class="calendar-day-actions">' +
    button('Add to-do','add-todo','plus','quiet','data-id="' + date + '" aria-label="Add to-do for ' + dateText(date) + '"') +
    '</div>';
}
function calendarDayClass(index,isToday) {
  return 'calendar-cell weekday-' + (index%7) + (isToday ? ' calendar-today' : '');
}
function weekdayHeadings() {
  return weekdays.map((day,index) => '<span class="calendar-weekday weekday-' + index + '">' + day + '</span>').join('');
}
function countEvents(events) {
  return events.reduce((total,entry) => ({due:total.due+Number(entry.due),planned:total.planned+Number(Boolean(entry.todo))}),{due:0,planned:0});
}
function eventSummary(entries) {
  const {due,planned} = countEvents(entries);
  return [due ? due + ' due' : '',planned ? planned + (planned === 1 ? ' to-do' : ' to-dos') : ''].filter(Boolean).join(' · ');
}
function monthCalendar(events,currentDate) {
  return '<div class="calendar-key"><span class="calendar-event due-event">Due</span>' +
    '<span class="calendar-event planned-event">To-do</span></div><div class="month-grid">' + weekdayHeadings() +
    monthGrid(selectedDate).map((date,index) => {
      if (date.slice(0,7) !== selectedDate.slice(0,7)) return '<div class="calendar-cell outside" aria-hidden="true"></div>';
      const entries = events.get(date) || [];
      const summary = eventSummary(entries);
      const isToday = date === currentDate;
      return '<button class="' + calendarDayClass(index,isToday) + '" data-action="calendar-day" data-id="' + date + '"' +
        (isToday ? ' aria-current="date"' : '') + ' aria-label="Open ' + dateText(date) + (summary ? ', ' + summary : '') + '">' +
        '<span class="month-cell-date"><strong>' + Number(date.slice(8)) + '</strong>' +
        (isToday ? '<span class="today-badge" aria-hidden="true">Today</span>' : '') + '</span>' +
        (summary ? '<small class="month-cell-summary">' + summary + '</small>' : '') +
        '<span class="month-cell-events">' + entries.slice(0,2).map(({item,due,todo}) =>
          '<span class="calendar-event ' + (due ? 'due-event' : 'planned-event') + (due && todo ? ' both-events' : '') + (todo?.done ? ' checked-calendar-event' : '') +
          '" title="' + escape(item.title) + '">' + escape(item.title) + '</span>').join('') +
        (entries.length > 2 ? '<small>+' + (entries.length-2) + ' more</small>' : '') + '</span></button>';
    }).join('') + '</div>';
}
function yearCalendar(events,currentDate) {
  const year = Number(selectedDate.slice(0,4));
  return '<div class="calendar-key"><span class="calendar-event due-event">Due</span>' +
    '<span class="calendar-event planned-event">To-do</span>' +
    (selectedDate.slice(0,4) === currentDate.slice(0,4) ? '<span class="today-badge">Today</span>' : '') +
    '</div><div class="year-grid">' +
    Array.from({length:12},(_,index) => {
      const date = dateAt(year,index+1);
      const dates = monthGrid(date);
      const month = date.slice(0,7);
      const name = monthName.format(new Date(date));
      const summary = eventSummary(dates.filter(day => day.slice(0,7) === month).flatMap(day => events.get(day) || []));
      return '<section class="year-month panel"><button class="year-month-heading" data-action="calendar-month" data-id="' + date +
        '" aria-label="Open ' + name + (summary ? ', ' + summary : '') + '"><strong>' +
        name + '</strong>' + (summary ? '<small>' + summary + '</small>' : '') + '</button>' +
        '<div class="mini-month">' + weekdayHeadings() + dates.map((day,position) => {
          if (day.slice(0,7) !== month) return '<span class="calendar-cell outside"></span>';
          const entries = events.get(day) || [];
          const {due,planned} = countEvents(entries);
          const isToday = day === currentDate;
          return '<button class="' + calendarDayClass(position,isToday) + (due ? ' mini-due' : '') +
            (planned ? ' mini-planned' : '') + '" data-action="calendar-day" data-id="' + day + '"' +
            (isToday ? ' aria-current="date"' : '') + ' aria-label="Open ' + dateText(day) +
            (entries.length ? ', ' + eventSummary(entries) : '') + '">' +
            '<span class="mini-day-number">' + Number(day.slice(8)) + '</span></button>';
        }).join('') + '</div></section>';
    }).join('') + '</div>';
}
function moveCalendar(amount) {
  const next = !amount ? today() : calendarView === 'week' ? addDays(selectedDate,amount*7) :
    shiftMonth(selectedDate,amount*(calendarView === 'year' ? 12 : 1));
  setCalendarDate(next);
  main.querySelector('[data-action="' + (!amount ? 'current' : amount < 0 ? 'previous' : 'next') + '"]')?.focus();
}
function showTodoDay(date) {
  if (!validDate(date)) return;
  openDialog(dateText(date),dayTodos(date,calendarEvents().get(date) || []));
  dialog.dataset.todoDay = date;
}
function todoChoice(item,date) {
  const added = item.todos?.some(todo => todo.date === date);
  return '<button class="todo-choice" type="button" data-action="pick-todo" data-id="' + escape(item.id) +
    '" data-date="' + date + '"' + (added ? ' disabled' : '') + '><span><strong>' + escape(item.title) +
    '</strong><small>' + escape(itemFor(item.project)?.title || areaFor(item.area)?.label || 'Standalone task') +
    '</small></span>' + (added ? '<small>Added</small>' : icon('plus')) + '</button>';
}
function todoChoices() {
  return state.items.filter(item => item.kind === 'task' && item.status !== 'done')
    .sort((a,b) => a.title.localeCompare(b.title));
}
function showTodoPicker(date) {
  if (!validDate(date)) return;
  const tasks = todoChoices();
  const groups = new Map();
  for (const task of tasks) {
    if (!groups.has(task.project)) groups.set(task.project,[]);
    groups.get(task.project).push(task);
  }
  const projects = state.items.filter(item => item.kind === 'project' && groups.has(item.id))
    .sort((a,b) => a.title.localeCompare(b.title));
  const group = (name,items) => '<details class="todo-project"><summary>' + escape(name) +
    ' <small>' + items.length + '</small></summary>' + items.map(item => todoChoice(item,date)).join('') + '</details>';
  openDialog('Add to-do · ' + dateText(date),'<div class="editor" id="todo-picker" data-date="' + date + '">' +
    button('Create new task','new-todo','plus','primary','data-id="' + date + '"') +
    '<label>Find a task<input type="search" id="todo-search" placeholder="Search by task name" autofocus></label>' +
    '<div id="todo-search-results" hidden></div><div id="todo-projects"><h3>Browse projects</h3>' +
    projects.map(project => group(project.title,groups.get(project.id))).join('') +
    (groups.has('') ? group('Standalone tasks',groups.get('')) : '') +
    (!tasks.length ? '<p class="quiet-text">No open tasks yet.</p>' : '') +
    '</div><p id="todo-error" role="alert" hidden></p><footer>' +
    button('Back to day','calendar-day','','secondary','data-id="' + date + '"') + '</footer></div>');
}
function filterTodoPicker(input) {
  const picker = input.closest('#todo-picker');
  const query = input.value.trim().toLocaleLowerCase();
  const matches = todoChoices().filter(item => item.title.toLocaleLowerCase().includes(query));
  const results = picker.querySelector('#todo-search-results');
  results.hidden = !query;
  picker.querySelector('#todo-projects').hidden = Boolean(query);
  results.innerHTML = !query ? '' : matches.length ?
    matches.map(item => todoChoice(item,picker.dataset.date)).join('') : '<p class="quiet-text">No matching tasks.</p>';
}
function addTodo(item,date) {
  if (!validDate(date) || item.kind !== 'task' || item.status === 'done') return;
  const todos = item.todos || [];
  if (todos.some(todo => todo.date === date)) return;
  if (!update({...item,todos:[...todos,{date,done:false}]})) { todoSaveError(); return; }
  render();
  showTodoDay(date);
}
function toggleTodo(control) {
  const item = itemFor(control.dataset.todoCheck);
  const date = control.dataset.date;
  const checked = control.checked;
  if (!item?.todos?.some(todo => todo.date === date) || !flushWeekNote() ||
      !update({...item,todos:item.todos.map(todo => todo.date === date ? {...todo,done:checked} : todo)})) {
    control.checked = !checked;
    return;
  }
  render();
  if (dialog.dataset.todoDay) showTodoDay(date);
  const root = dialog.open ? dialog : main;
  [...root.querySelectorAll('[data-todo-check]')].find(input =>
    input.dataset.todoCheck === item.id && input.dataset.date === date)?.focus();
}
function editTodo(item,date='',fromTask=false) {
  if (date ? !item.todos?.some(todo => todo.date === date) : !fromTask || item.kind !== 'task') return;
  const id = 'data-id="' + escape(item.id) + '"';
  const origin = fromTask ? ' data-from-task' : '';
  openDialog(date ? 'Change to-do date' : 'Add to-do date',
    '<form id="todo-date-editor" class="editor"' + origin + '><p><strong>' + escape(item.title) +
    '</strong></p><input name="entry" type="hidden" value="' + escape(item.id) +
    '"><input name="original" type="hidden" value="' + date +
    '">' + dateField('date','Planned to-do date',date || today(),
      {required:true,autoFocus:true,min:calendarMin,max:calendarMax}) +
    '<p id="todo-error" role="alert" hidden></p><footer>' +
    (date ? button('Remove to-do','remove-todo','','danger',id + origin + ' data-date="' + date + '"') : '') +
    (fromTask ? button('Back to task','open-task','','secondary',id) :
      button('Back to day','calendar-day','','secondary','data-id="' + date + '"')) +
    '<button type="submit" class="button primary">Save date</button></footer></form>');
}
function changeTodoDate(item,original,date,fromTask=false) {
  const todos = item.todos || [];
  const entry = todos.find(todo => todo.date === original);
  if (original ? !entry : !fromTask || item.kind !== 'task' || !date) return;
  if (date && (!validDate(date) || date < calendarMin || date > calendarMax)) {
    todoSaveError('Enter a valid date.');
    return;
  }
  const remaining = todos.filter(todo => todo.date !== original);
  if (date && remaining.some(todo => todo.date === date)) {
    todoSaveError('This task is already on that day’s to-do list.');
    return;
  }
  if (!update({...item,todos:date ? [...remaining,{date,done:entry?.done ?? false}] : remaining})) {
    todoSaveError();
    return;
  }
  render();
  if (fromTask) openTask(itemFor(item.id), (date || original) < today());
  else showTodoDay(date || original);
}
function todoSaveError(message='Could not save. Browser storage may be full or disabled.') {
  const error = dialog.querySelector('#todo-error');
  error.hidden = false;
  error.textContent = message;
}
