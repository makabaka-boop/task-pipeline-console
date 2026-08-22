import './styles.css';

const taskTypeOptions = [
  { value: 'bugfix', label: 'Bugfix · 自动修复' },
  { value: 'feature', label: 'Feature · 新功能' },
  { value: 'refactor', label: 'Refactor · 代码重构' },
];

const scaleOptions = [
  { value: 'standard', label: '标准 · 2,000 < 行 < 5,000 / 20 < 文件 < 50', short: '标准 · 2,000–5,000 行' },
  { value: 'small', label: '轻量 · 800 < 行 < 2,000 / 8 < 文件 < 20', short: '轻量 · 800–2,000 行' },
  { value: 'large', label: '大型 · 5,000 < 行 < 12,000 / 50 < 文件 < 120', short: '大型 · 5,000–12,000 行' },
];

const initialTasks = [
  { id: '0016', name: 'network-policy-rule-engine', hash: '82a093ede4ce', type: 'bugfix', typeLabel: 'bugfix', frontend: '无', stage: 'G1 缺陷环境与验收测试准备', status: 'failed', statusLabel: '失败', created: '08/22 20:34:02', count: 0 },
  { id: '0015', name: 'billing-ledger-reconcile', hash: '6df13c045a21', type: 'refactor', typeLabel: 'refactor', frontend: 'React', stage: 'G2 模型修复与回归', status: 'running', statusLabel: '生成中', created: '08/22 20:25:18', count: 3 },
  { id: '0014', name: 'search-index-optimizer', hash: 'c9ab8e24a51d', type: 'feature', typeLabel: 'feature', frontend: 'Vue', stage: 'G1 缺陷环境与验收测试准备', status: 'completed', statusLabel: '已完成', created: '08/22 19:46:30', count: 1 },
  { id: '0013', name: 'user-permission-matrix', hash: '4a0d23b5e1f0', type: 'bugfix', typeLabel: 'bugfix', frontend: '无', stage: '等待资源分配', status: 'queued', statusLabel: '排队中', created: '08/22 19:18:44', count: 0 },
  { id: '0012', name: 'event-stream-replayer', hash: 'aa93f0de43b1', type: 'feature', typeLabel: 'feature', frontend: 'React', stage: 'G2 模型修复与回归', status: 'completed', statusLabel: '已完成', created: '08/22 18:52:11', count: 2 },
  { id: '0011', name: 'cache-warmup-service', hash: '0d2c9f84a6d2', type: 'refactor', typeLabel: 'refactor', frontend: '无', stage: '等待资源分配', status: 'queued', statusLabel: '排队中', created: '08/22 18:40:06', count: 0 },
];

const state = {
  taskType: 'bugfix',
  scale: 'standard',
  bugCount: '1',
  directory: '0815',
  tasks: initialTasks,
  filterProject: 'all',
  filterType: 'all',
  filterStatus: 'all',
  filterFrontend: 'all',
  perPage: '20',
  selected: new Set(),
  activeNav: 'new',
};

const app = document.querySelector('#app');

function optionMarkup(options, selected) {
  return options.map((option) => `<option value="${option.value}" ${option.value === selected ? 'selected' : ''}>${option.label}</option>`).join('');
}

function getScale() {
  return scaleOptions.find((option) => option.value === state.scale) ?? scaleOptions[0];
}

function summaryMarkup() {
  return `将在 <strong>${state.directory || '未命名目录'}</strong> 下新建 <strong>1</strong> 个项目，生成 <strong>${state.bugCount}</strong> 条 Bug <span>（非测试 Go 行数 ${getScale().label.replace(/.*· /, '')} / 前端不计）</span>`;
}

function render() {
  app.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="brand-block">
          <div class="brand-mark" aria-hidden="true"><span>TP</span></div>
          <div class="brand-copy">
            <strong>Task Pipeline</strong>
            <span>自动化任务工作台</span>
          </div>
        </div>
        <nav class="main-nav" aria-label="主导航">
          ${[['new', '新建'], ['projects', '项目'], ['export', '导出']].map(([value, label]) => `<button class="nav-item ${state.activeNav === value ? 'active' : ''}" data-nav="${value}">${label}</button>`).join('')}
        </nav>
        <div class="topbar-actions">
          <button class="icon-button notification-button" aria-label="通知" title="通知"><span class="notification-glyph">!</span><i></i></button>
          <div class="running-count"><b>${state.tasks.filter((task) => task.status === 'running').length}</b><span>个任务运行中</span></div>
          <div class="avatar" aria-label="当前用户">YL</div>
        </div>
      </header>

      <main>
        <section class="intro section-frame">
          <div class="section-number">01</div>
          <div>
            <p class="eyebrow">WORKSPACE / CREATE</p>
            <h1>新建项目</h1>
            <p class="intro-copy">先生成项目文档，再实现核心版本并做第一次业务扩写，之后逐条建立 G1 缺陷环境、准备验收测试，完成模型修复并生成 G2 / R1。</p>
          </div>
          <div class="intro-meta"><span class="live-dot"></span> 仅前端演示</div>
        </section>

        <section class="create-panel section-frame" aria-labelledby="create-title">
          <div class="section-label" id="create-title">创建参数 <span>CONFIGURATION</span></div>
          <div class="form-grid">
            <label class="field">
              <span>任务类型</span>
              <select data-field="taskType">${optionMarkup(taskTypeOptions, state.taskType)}</select>
            </label>
            <label class="field field-wide">
              <span>项目规模</span>
              <select data-field="scale">${optionMarkup(scaleOptions, state.scale)}</select>
            </label>
            <label class="field">
              <span>每个项目生成 Bug</span>
              <select data-field="bugCount">
                <option value="1" ${state.bugCount === '1' ? 'selected' : ''}>1 条</option>
                <option value="2" ${state.bugCount === '2' ? 'selected' : ''}>2 条</option>
                <option value="3" ${state.bugCount === '3' ? 'selected' : ''}>3 条</option>
              </select>
            </label>
            <label class="field">
              <span>放置目录 <em>（工作区内）</em></span>
              <div class="input-prefix"><span>/</span><input data-field="directory" value="${state.directory}" aria-label="放置目录" /></div>
            </label>
          </div>
          <div class="summary-row">
            <p>${summaryMarkup()}</p>
            <button class="primary-action" data-action="create"><span class="play-icon">▶</span> 开始新建</button>
          </div>
        </section>

        <section class="queue-section section-frame" aria-labelledby="queue-title">
          <div class="queue-heading">
            <div>
              <p class="eyebrow">QUEUE / LIVE VIEW</p>
              <h2 id="queue-title">任务队列</h2>
            </div>
            <div class="queue-heading-right"><span class="queue-status"><span class="status-pulse"></span> 自动刷新已开启</span><span>更新于 <b id="updated-time">21:10:56</b></span></div>
          </div>
          <div class="stats-strip">
            <div><span>全部任务</span><strong>${state.tasks.length}</strong></div>
            <div><span>运行中</span><strong class="green-text">${state.tasks.filter((task) => task.status === 'running').length}</strong></div>
            <div><span>已完成</span><strong>${state.tasks.filter((task) => task.status === 'completed').length}</strong></div>
            <div><span>需关注</span><strong class="red-text">${state.tasks.filter((task) => task.status === 'failed').length}</strong></div>
          </div>
          <div class="filter-bar">
            <label class="filter-field"><span>项目</span><select data-filter="filterProject"><option value="all">全部项目</option>${state.tasks.map((task) => `<option value="${task.id}" ${state.filterProject === task.id ? 'selected' : ''}>${task.id} · ${task.name}</option>`).join('')}</select></label>
            <label class="filter-field"><span>类型</span><select data-filter="filterType"><option value="all">全部类型</option>${taskTypeOptions.map((option) => `<option value="${option.value}" ${state.filterType === option.value ? 'selected' : ''}>${option.value}</option>`).join('')}</select></label>
            <label class="filter-field"><span>状态</span><select data-filter="filterStatus"><option value="all">全部状态</option><option value="running" ${state.filterStatus === 'running' ? 'selected' : ''}>生成中</option><option value="queued" ${state.filterStatus === 'queued' ? 'selected' : ''}>排队中</option><option value="completed" ${state.filterStatus === 'completed' ? 'selected' : ''}>已完成</option><option value="failed" ${state.filterStatus === 'failed' ? 'selected' : ''}>失败</option></select></label>
            <label class="filter-field"><span>前端</span><select data-filter="filterFrontend"><option value="all">全部前端</option><option value="无" ${state.filterFrontend === '无' ? 'selected' : ''}>无</option><option value="React" ${state.filterFrontend === 'React' ? 'selected' : ''}>React</option><option value="Vue" ${state.filterFrontend === 'Vue' ? 'selected' : ''}>Vue</option></select></label>
            <label class="filter-field per-page"><span>每页</span><select data-filter="perPage"><option value="20" ${state.perPage === '20' ? 'selected' : ''}>20 条</option><option value="10" ${state.perPage === '10' ? 'selected' : ''}>10 条</option></select></label>
            <div class="pagination"><span>第 1 / 2 页 · 1-${Math.min(Number(state.perPage), filteredTasks().length)} / ${filteredTasks().length} 条</span><button class="icon-button pager-button" aria-label="上一页" title="上一页">←</button><button class="icon-button pager-button" aria-label="下一页" title="下一页">→</button></div>
          </div>
          <div class="bulk-bar"><label class="check-label"><input type="checkbox" data-action="select-all" ${filteredTasks().length > 0 && filteredTasks().every((task) => state.selected.has(task.id) ) ? 'checked' : ''}/><span>全选本页</span></label><span class="selected-count">已选 ${state.selected.size} 个</span><button class="text-action danger" data-action="delete-selected" ${state.selected.size === 0 ? 'disabled' : ''}>删除选中</button></div>
          <div class="task-list">
            ${renderTasks()}
          </div>
        </section>
      </main>
      <div class="toast" role="status" aria-live="polite"></div>
    </div>`;
  bindEvents();
}

function filteredTasks() {
  return state.tasks.filter((task) => {
    return (state.filterProject === 'all' || task.id === state.filterProject)
      && (state.filterType === 'all' || task.type === state.filterType)
      && (state.filterStatus === 'all' || task.status === state.filterStatus)
      && (state.filterFrontend === 'all' || task.frontend === state.filterFrontend);
  });
}

function renderTasks() {
  const tasks = filteredTasks();
  if (!tasks.length) return '<div class="empty-state"><div class="empty-icon">⌁</div><strong>没有匹配的任务</strong><span>调整筛选条件后再试</span></div>';
  return tasks.map((task) => `
    <article class="task-row ${task.status}" data-task-id="${task.id}">
      <label class="row-check"><input type="checkbox" data-task-check="${task.id}" ${state.selected.has(task.id) ? 'checked' : ''}/><span></span></label>
      <div class="task-main"><div class="task-title-line"><strong>${task.id}-${task.name}</strong><span class="task-hash">${task.hash}</span></div><p>${task.stage}</p><div class="task-tags"><span class="tag tag-${task.type}">${task.typeLabel}</span><span class="tag tag-frontend">前端 ${task.frontend}</span></div></div>
      <div class="task-stage"><span class="column-label">当前阶段</span><span class="stage-chip">${task.stage}</span></div>
      <div class="task-created"><span class="column-label">创建时间</span><time>${task.created}</time></div>
      <div class="task-status"><span class="status-badge status-${task.status}"><span class="status-dot"></span>${task.statusLabel}</span><span class="bug-count">${task.count ? `已生成 ${task.count} 条 Bug` : '项目累计落表 0 条'}</span></div>
      <div class="row-actions">${task.status === 'failed' ? '<button class="row-action" data-action="retry" title="重试任务">重试</button>' : task.status === 'running' ? '<button class="row-action" data-action="pause" title="暂停任务">暂停</button>' : '<button class="row-action" data-action="view" title="查看项目">查看</button>'}<button class="delete-button" data-action="delete" aria-label="删除任务" title="删除任务">×</button></div>
    </article>`).join('');
}

function showToast(message, kind = 'success') {
  const toast = document.querySelector('.toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast visible ${kind}`;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => { toast.className = 'toast'; }, 2800);
}

function bindEvents() {
  document.querySelectorAll('[data-nav]').forEach((button) => button.addEventListener('click', () => {
    state.activeNav = button.dataset.nav;
    render();
    if (state.activeNav !== 'new') showToast(`${button.textContent}视图为演示状态`, 'info');
  }));
  document.querySelectorAll('[data-field]').forEach((element) => {
    const eventName = element.tagName === 'SELECT' ? 'change' : 'input';
    element.addEventListener(eventName, () => {
      state[element.dataset.field] = element.value;
      if (eventName === 'change') {
        render();
      } else {
        const summary = document.querySelector('.summary-row p');
        if (summary) summary.innerHTML = summaryMarkup();
      }
    });
  });
  document.querySelectorAll('[data-filter]').forEach((element) => element.addEventListener('change', () => {
    state[element.dataset.filter] = element.value;
    render();
  }));
  document.querySelector('[data-action="create"]')?.addEventListener('click', () => {
    const nextNumber = String(Math.max(...state.tasks.map((task) => Number(task.id)), 16) + 1).padStart(4, '0');
    const type = taskTypeOptions.find((option) => option.value === state.taskType);
    state.tasks.unshift({ id: nextNumber, name: `${state.directory || 'untitled'}-project`, hash: Math.random().toString(16).slice(2, 14), type: state.taskType, typeLabel: state.taskType, frontend: '无', stage: '等待资源分配', status: 'queued', statusLabel: '排队中', created: '刚刚', count: 0 });
    render();
    showToast(`已创建 ${nextNumber} · ${type.label}`);
  });
  document.querySelector('[data-action="select-all"]')?.addEventListener('change', (event) => {
    filteredTasks().forEach((task) => event.target.checked ? state.selected.add(task.id) : state.selected.delete(task.id));
    render();
  });
  document.querySelectorAll('[data-task-check]').forEach((checkbox) => checkbox.addEventListener('change', (event) => {
    event.target.checked ? state.selected.add(event.target.dataset.taskCheck) : state.selected.delete(event.target.dataset.taskCheck);
    render();
  }));
  document.querySelectorAll('[data-task-id] [data-action]').forEach((button) => button.addEventListener('click', () => handleTaskAction(button.dataset.action, button.closest('[data-task-id]').dataset.taskId)));
  document.querySelector('[data-action="delete-selected"]')?.addEventListener('click', () => {
    const count = state.selected.size;
    state.tasks = state.tasks.filter((task) => !state.selected.has(task.id));
    state.selected.clear();
    render();
    showToast(`已删除 ${count} 个任务`, 'info');
  });
  document.querySelector('.notification-button')?.addEventListener('click', () => showToast('当前没有新的通知', 'info'));
  document.querySelectorAll('.pager-button').forEach((button) => button.addEventListener('click', () => showToast('当前为演示数据，仅展示第一页', 'info')));
}

function handleTaskAction(action, id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;
  if (action === 'delete') {
    state.tasks = state.tasks.filter((item) => item.id !== id);
    state.selected.delete(id);
    render();
    showToast(`已删除 ${id} 项目`, 'info');
  } else if (action === 'retry') {
    task.status = 'running'; task.statusLabel = '生成中'; task.stage = '重新执行任务';
    render();
    showToast(`${id} 已加入运行队列`);
  } else if (action === 'pause') {
    task.status = 'queued'; task.statusLabel = '排队中'; task.stage = '已暂停，等待继续';
    render();
    showToast(`${id} 已暂停`, 'info');
  } else {
    showToast(`正在打开 ${id} 项目详情`, 'info');
  }
}

render();
