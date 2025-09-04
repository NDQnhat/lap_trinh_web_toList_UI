import { useState } from 'react';
import type { Todo } from '../types/Todo';

interface TodoItemProps {
    todo: Todo;
    onDelete: (id: number) => void;
    onEdit: (id: number, newText: string) => void;
}

function TodoItem({ todo, onDelete, onEdit }: TodoItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(todo.text);

    const handleSave = () => {
    if (newText.trim()) {
        onEdit(todo.id, newText.trim());
        setIsEditing(false);
    }
    };

    return (
    <li style={{ marginBottom: 10 }}>
        {isEditing ? (
        <>
            <input type="text" value={newText} onChange={e => setNewText(e.target.value)}
            style={{ padding: 6, borderRadius: '10px'}} />
            <button onClick={handleSave} style={{ marginLeft: 10, background: '#198754', color: 'white' }}> Lưu </button>
            <button onClick={() => setIsEditing(false)} style={{ marginLeft: 5 }}> Hủy </button>
        </>
        ) : (
        <>
            <span>{todo.text}</span>
            <button onClick={() => setIsEditing(true)} style={{ marginLeft: 10, background: '#ffc107', color: 'white' }}> Sửa </button>
            <button onClick={() => onDelete(todo.id)} style={{ marginLeft: 5, background: '#dc3545', color: 'white' }}> Xóa </button>
        </>
        )}
    </li>
    );
}

export default TodoItem;
