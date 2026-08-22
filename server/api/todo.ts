import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid'

const filePath = path.join(process.cwd(), 'todos.json');

export interface TodoItems {
  content: string,
  id: string
}

export async function getTodos(): Promise<TodoItems[]> {
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function addTodo(content: string) {
  const todos = await getTodos();
  const newTodo: TodoItems = { id: uuidv4(), content };
  todos.unshift(newTodo);
  await fs.writeFile(filePath, JSON.stringify(todos, null, 2));
}

export async function deleteTodo(id: string) {
  let todos = await getTodos();
  todos = todos.filter(item => item.id !== id);
  await fs.writeFile(filePath, JSON.stringify(todos, null, 2));
}

export default defineEventHandler(async (e) => {
    const method = getMethod(e);
    if(method == 'GET'){
      return await getTodos();
    }
    if(method == 'POST'){
      const body = await readBody(e);
      if(!body?.content){
        throw createError({ statusCode: 400, statusMessage: 'Thiếu nội dung content' });
      }
      await addTodo(body.content);
      return { success: true };
    }
    if(method == 'DELETE'){
      const query = getQuery(e);
      const targetId = query.id as string;
      if (!targetId) {
        throw createError({ statusCode: 400, statusMessage: 'Thiếu tham số id để xóa' });
      }
      await deleteTodo(targetId);
      return { success: true };
    }
});