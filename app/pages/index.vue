<script setup lang="ts">
  import { ElButton, ElInput } from 'element-plus';
  import { computed, ref} from 'vue';
  import Todo from '@/components/Todo.vue';
  import { v4 as uuidv4 } from 'uuid';
  import 'element-plus/dist/index.css';
  import type { TodoItems } from '#server/api/todo';
  const { data: serverTodo } = await useFetch<TodoItems[]>('/api/todo');

  const todo = ref('');
  const todoList = ref<TodoItems[]>(serverTodo.value || []);

  const onButtonClick = async () => {
  if (todo.value.trim() === '') return;

    const newTodo: TodoItems = {
        content: todo.value,
        id: uuidv4()
    };

    todoList.value.unshift(newTodo);
    todo.value = '';

    await $fetch('/api/todo', {
      method: 'POST',
      body: newTodo
    });
  }

  const deleteTodo = async (targetId: string) => {

    todoList.value = todoList.value.filter((item) => item.id !== targetId);
    await $fetch('/api/todo', {
      method: 'DELETE',
      query: { id: targetId }
    });
  }
</script>

<template>
  <div>
    <ElInput :clearable="true" v-model="todo" placeholder="please input todo content" style="
      width: 400px;
      height: 50px;
      font-size: 20px;"></ElInput>
    <ElButton type="primary" @click="onButtonClick()" :disabled="todo.trim() === ''" style="
      height: 50px;
      width: 80px;
      font-size: 20px;  
    ">Add</ElButton>
    <Todo v-for="item in todoList" :name="item.content" :id="item.id" @click="deleteTodo(item.id)"/>
  </div>
</template>  

<style scoped>

</style>
