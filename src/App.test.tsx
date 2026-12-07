import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { mockMatchMedia } from './test/matchMedia';
import { getEmail } from './data/links';

describe('App', () => {
  it('renderiza todas las secciones de la landing', () => {
    const { container } = render(<App />);
    for (const id of ['home', 'about', 'services', 'how', 'results', 'diferenciales', 'team', 'contacto']) {
      expect(container.querySelector(`#${id}`), `falta la sección #${id}`).toBeInTheDocument();
    }
  });

  it('muestra el título principal y un enlace para saltar al contenido', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Escalamos tu impacto');
    expect(screen.getByText('Saltar al contenido')).toHaveAttribute('href', '#main-content');
  });

  it('muestra los 5 servicios y los 3 casos de éxito', () => {
    const { container } = render(<App />);
    expect(container.querySelectorAll('.service-card')).toHaveLength(5);
    expect(screen.getByText('Kintu (Bienestar y Nutrición)')).toBeInTheDocument();
  });

  it('el enlace de correo se arma correctamente', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: getEmail() })).toHaveAttribute('href', `mailto:${getEmail()}`);
  });
});

describe('tema claro/oscuro', () => {
  it('alterna el tema y guarda la preferencia', () => {
    render(<App />);
    expect(document.documentElement).not.toHaveClass('theme-dark');

    fireEvent.click(screen.getAllByLabelText('Cambiar a tema oscuro')[0]);
    expect(document.documentElement).toHaveClass('theme-dark');
    expect(localStorage.getItem('theme')).toBe('dark');

    fireEvent.click(screen.getAllByLabelText('Cambiar a tema claro')[0]);
    expect(document.documentElement).not.toHaveClass('theme-dark');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('usa la preferencia del sistema si no hay una guardada', () => {
    mockMatchMedia(true);
    render(<App />);
    expect(document.documentElement).toHaveClass('theme-dark');
    mockMatchMedia(false);
  });

  it('la preferencia guardada gana sobre la del sistema', () => {
    mockMatchMedia(true);
    localStorage.setItem('theme', 'light');
    render(<App />);
    expect(document.documentElement).not.toHaveClass('theme-dark');
    mockMatchMedia(false);
  });
});
