export default function Footer() {
  return (
    <footer className="bg-card border-t border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">⚡ Генератор HTML/CSS блоків для Elementor</p>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition">
            Документація
          </a>
          <a href="#" className="hover:text-foreground transition">
            GitHub
          </a>
          <a href="#" className="hover:text-foreground transition">
            Контакти
          </a>
          <span>v0.1.0</span>
        </div>
      </div>
    </footer>
  )
}
