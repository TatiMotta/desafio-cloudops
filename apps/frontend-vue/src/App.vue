<script setup>
import { ref, computed, onMounted } from 'vue';
import { API_URL, listTasks, addTask, toggleTask, removeTask } from './api.js';

const tasks = ref([]);
const title = ref('');
const online = ref(true);

const done = computed(() => tasks.value.filter((t) => t.done).length);

const load = () =>
  listTasks()
    .then((data) => { tasks.value = data; online.value = true; })
    .catch(() => { online.value = false; });

const submit = async () => {
  if (!title.value.trim()) return;
  await addTask(title.value);
  title.value = '';
  load();
};

onMounted(load);
</script>

<template>
  <main class="app">
    <header class="header">
      <h1>Tarefas <span class="stack-tag">Vue</span></h1>
      <span class="badge" :class="{ offline: !online }">
        <span class="dot" /> {{ API_URL }}
      </span>
    </header>

    <section class="card">
      <div v-if="!online" class="error">Não foi possível acessar a API em {{ API_URL }}</div>

      <form class="form" @submit.prevent="submit">
        <input v-model="title" placeholder="O que precisa ser feito?" />
        <button class="btn">Adicionar</button>
      </form>

      <div v-if="tasks.length === 0" class="empty"><span class="emoji">📝</span>Nenhuma tarefa por aqui.</div>
      <ul v-else class="list">
        <li v-for="t in tasks" :key="t.id" class="item">
          <button class="check" :class="{ done: t.done }" @click="toggleTask(t.id).then(load)">
            {{ t.done ? '✓' : '' }}
          </button>
          <span class="title" :class="{ done: t.done }" @click="toggleTask(t.id).then(load)">{{ t.title }}</span>
          <button class="remove" title="Remover" @click="removeTask(t.id).then(load)">×</button>
        </li>
      </ul>

      <div class="footer">
        <span>{{ tasks.length }} {{ tasks.length === 1 ? 'tarefa' : 'tarefas' }}</span>
        <span>{{ done }} concluída{{ done === 1 ? '' : 's' }}</span>
      </div>
    </section>
  </main>
</template>
