import type { Todo } from '../types/Todo';
import TodoItem from './TodoItem';

interface TodoListProps {
    todos: Todo[];
    onDelete: (id: number) => void;
    onEdit: (id: number, newText: string) => void;
}

function TodoList({ todos, onDelete, onEdit }: TodoListProps) {
    return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onEdit={onEdit} />
        ))}
    </ul>
    );
}

export default TodoList;
