import { describe, test, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TodoApp from '../components/TodoApp';
import api from './api/axios';

vi.mock('../api/axios');

describe('TodoApp', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renderiza el título principal', () => {
    render(<TodoApp />);
    expect(screen.getByText(/Todos For The Day!/i)).toBeInTheDocument();
  });

  test('carga tareas desde el backend', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: [
        {
          id: 1,
          title: 'Test task',
          description: 'Testing',
          completed: false,
        },
      ],
    });

    render(<TodoApp />);

    expect(await screen.findByText('Test task')).toBeInTheDocument();
    expect(screen.getByText('Testing')).toBeInTheDocument();
  });

  test('crea una nueva tarea', async () => {
    (api.get as any).mockResolvedValueOnce({ data: [] });

    (api.post as any).mockResolvedValueOnce({
      data: {
        id: 2,
        title: 'Nueva tarea',
        description: 'Descripción',
        completed: false,
      },
    });

    render(<TodoApp />);

    fireEvent.change(screen.getByPlaceholderText(/Add Task Title/i), {
      target: { value: 'Nueva tarea' },
    });

    fireEvent.change(screen.getByPlaceholderText(/Add Task Description/i), {
      target: { value: 'Descripción' },
    });

    fireEvent.click(screen.getByText(/Add Todo/i));

    await waitFor(() => {
      expect(screen.getByText('Nueva tarea')).toBeInTheDocument();
      expect(screen.getByText('Descripción')).toBeInTheDocument();
    });
  });
});
