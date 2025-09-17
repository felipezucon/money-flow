const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-800 w-full min-w-screen h-13 flex items-center justify-center">
      <div>
        <p className="text-sm font-light">
          MoneyFlow &copy; {currentYear} &mdash; Desenvolvido por{' '}
          <strong className="font-semibold">Felipe Zucon Salvador</strong>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
