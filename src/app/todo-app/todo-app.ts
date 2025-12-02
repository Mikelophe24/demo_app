import { Component, signal, computed } from '@angular/core';
import { NgFor, NgIf, NgClass } from '@angular/common';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

type Filter = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [NgFor, NgIf, NgClass],
  templateUrl: './todo-app.html',
  styles: [
    `
      .done {
        text-decoration: line-through;
      }
      .active {
        font-weight: bold;
      }
    `,
  ],
})
export class TodoListComponent {
  todos = signal<Todo[]>([
    { id: 1, title: 'Học Angular signals', completed: true },
    { id: 2, title: 'Làm ví dụ computed', completed: false },
    { id: 3, title: 'Đọc docs Angular', completed: false },
  ]);

  filter = signal<Filter>('all');
  search = signal('');

  // thống kê
  totalCount = computed(() => this.todos().length);

  completedCount = computed(() => this.todos().filter((t) => t.completed).length);

  // kết hợp: todos + filter + search
  visibleTodos = computed(() => {
    const currentFilter = this.filter();
    const keyword = this.search().toLowerCase().trim();

    let result = this.todos();

    // lọc theo filter
    if (currentFilter === 'active') {
      result = result.filter((t) => !t.completed);
    } else if (currentFilter === 'completed') {
      result = result.filter((t) => t.completed);
    }

    // lọc theo search
    if (keyword) {
      result = result.filter((t) => t.title.toLowerCase().includes(keyword));
    }

    // sort theo title
    return [...result].sort((a, b) => a.title.localeCompare(b.title));
  });

  setFilter(f: Filter) {
    this.filter.set(f);
  }

  setSearch(value: string) {
    this.search.set(value);
  }

  toggle(id: number) {
    this.todos.update((list) =>
      list.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  }

  addTodo(title: string) {
    if (!title.trim()) return;
    this.todos.update((list) => [
      ...list,
      { id: Date.now(), title: title.trim(), completed: false },
    ]);
  }
}
