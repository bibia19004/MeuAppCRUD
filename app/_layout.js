// app/_layout.js
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // Isso configura uma navegação em "pilha"
    <Stack>
      <Stack.Screen 
        name="index" // Refere-se ao arquivo app/index.js
        options={{ title: 'Minhas Tarefas' }} 
      />
      <Stack.Screen 
        name="form" // Refere-se ao arquivo app/form.js
        options={{ title: 'Formulário de Tarefa' }} 
      />
    </Stack>
  );
}