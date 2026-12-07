export default function Footer() {
  return (
    <footer className="py-12 border-t border-black/12 mt-12 bg-paper/50">
      <div className="container mx-auto px-6 text-center text-sm text-muted">
        <p>
          &copy; {new Date().getFullYear()} Catalisis. Todos los derechos reservados. | Diseñado con{' '}
          <span className="text-brand font-bold">propósito</span>.
        </p>
      </div>
    </footer>
  );
}
