import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Tarefa {
  id: number;
  texto: string;
  concluida: boolean;
  tipo: 'mercado' | 'pessoal' | 'profissional';
}

const tarefasIniciais: Tarefa[] = JSON.parse(localStorage.getItem('tarefas') || '[]');

const tarefasSlice = createSlice({
  name: 'tarefas',
  initialState: tarefasIniciais,
  reducers: {
    adicionarTarefa: (state, action: PayloadAction<{ texto: string; tipo: 'mercado' | 'pessoal' | 'profissional' }>) => {
      state.push({
        id: Date.now(),
        texto: action.payload.texto,
        concluida: false,
        tipo: action.payload.tipo,
      });
    },
    marcarComoConcluida: (state, action: PayloadAction<number>) => {
      const tarefa = state.find((t) => t.id === action.payload);
      if (tarefa) tarefa.concluida = !tarefa.concluida;
    },
    removerTarefa: (state, action: PayloadAction<number>) => {
      return state.filter((t) => t.id !== action.payload);
    },
    // setTarefas removido pois não é utilizado
  },
});

export const { adicionarTarefa, marcarComoConcluida, removerTarefa } = tarefasSlice.actions;
export default tarefasSlice.reducer;
