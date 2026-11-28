export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-[#003462] px-6 py-4 text-sm text-gray-200">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
        <span>Copyright &copy; {currentYear}</span>
        <span>Made With ❤️ By Es</span>
      </div>
    </footer>
  );
}
