import { useState } from 'react';

interface AddTodoProps {
    onAdd: (text: string) => void;      
}

function AddTodo({ onAdd }: AddTodoProps) {
    const [text, setText] = useState('');

    const handleAdd = () => {
    if (text.trim()) {
        onAdd(text.trim());
        setText('');
    }
    };

    return (
    <div style={{ marginBottom: 20, display: 'flex' }}>
        <input type="text" value={text} onChange={e => setText(e.target.value)} placeholder="Thêm công việc..."
        style={{ padding: 8, borderRadius: '8px' }} />
        <button onClick={handleAdd} style={{ padding: 8, marginLeft: 10, color: 'white', background: '#0d6efd' }}> Thêm </button>
    </div>
    );
}

export default AddTodo;
