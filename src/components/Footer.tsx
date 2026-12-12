export default function Footer() {
  return (
    <footer className="py-12 border-t border-black/12 mt-12 bg-paper/50">
      <div className="container mx-auto px-6 text-center text-sm text-muted">
        {/* El año se calcula al construir y al cargar; suppressHydrationWarning evita el aviso si difieren. */}
        <p suppressHydrationWarning>
          &copy; {new Date().getFullYear()} Catalisis. Todos los derechos reservados. | Diseñado con{' '}
          <span className="text-accent font-bold">propósito</span>.
        </p>
      </div>
    </footer>
  );
}
