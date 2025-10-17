export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col gap-3 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Yomake Template.</p>
        <div className="flex gap-4">
          <a href="/pricing" className="hover:text-foreground">
            Pricing
          </a>
          <a href="/login" className="hover:text-foreground">
            Login
          </a>
          <a href="/register" className="hover:text-foreground">
            Register
          </a>
        </div>
      </div>
    </footer>
  );
}
