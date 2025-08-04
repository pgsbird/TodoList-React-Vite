import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from './store';
import { adicionarTarefa, marcarComoConcluida, removerTarefa } from './store/tarefasSlice';

function App() {
  const tarefas = useSelector((state: RootState) => state.tarefas);
  const dispatch = useDispatch();
  const [novaTarefa, setNovaTarefa] = useState('');
  const [tipo, setTipo] = useState<'mercado' | 'pessoal' | 'profissional'>('mercado');

  // Sincroniza tarefas com localStorage
  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  const handleAdicionar = () => {
    if (!novaTarefa.trim()) return;
    dispatch(adicionarTarefa({ texto: novaTarefa, tipo }));
    setNovaTarefa('');
  };

  return (
    <div className="p-5 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">📝 To-Do List</h1>
      <div className="flex mb-4">
        <input
          className="border rounded px-2 py-1 flex-1 mr-2"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          placeholder="Digite uma nova tarefa"
          onKeyDown={e => { if (e.key === 'Enter') handleAdicionar(); }}
        />
        <select
          value={tipo}
          onChange={e => setTipo(e.target.value as any)}
          className="border rounded px-2 py-1 mr-2"
        >
          <option value="mercado">Mercado</option>
          <option value="pessoal">Pessoal</option>
          <option value="profissional">Profissional</option>
        </select>
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded disabled:opacity-50"
          onClick={handleAdicionar}
          disabled={!novaTarefa.trim()}
        >
          Adicionar
        </button>
      </div>
      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => dispatch(marcarComoConcluida(tarefa.id))}
              className="mr-2"
            />
            <span
              className={
                'flex-1' + (tarefa.concluida ? ' line-through text-gray-400' : '')
              }
            >
              {tarefa.texto}
            </span>
            <button
              className="ml-2 text-red-500 hover:text-red-700"
              onClick={() => dispatch(removerTarefa(tarefa.id))}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;