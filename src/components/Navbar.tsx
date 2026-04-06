export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-6 z-20 bg-transparent">
      <h1 className="font-bold text-xl text-white">LinkedOut</h1>
      <div className="space-x-6 font-bold text-xl">
        <a
          href="#home"
          className="text-white hover:text-white visited:text-white focus:text-white active:text-white no-underline"
          style={{ color: "white" }}
        >
          Home
        </a>
        <a
          href="#speakers"
          className="text-white hover:text-white visited:text-white focus:text-white active:text-white no-underline"
          style={{ color: "white" }}
        >
          Speakers
        </a>
        <a
          href="#team"
          className="text-white hover:text-white visited:text-white focus:text-white active:text-white no-underline"
          style={{ color: "white" }}
        >
          Team
        </a>
        <a
          href="#agenda"
          className="text-white hover:text-white visited:text-white focus:text-white active:text-white no-underline"
          style={{ color: "white" }}
        >
          Agenda
        </a>
        <a
          href="#opportunities"
          className="text-white hover:text-white visited:text-white focus:text-white active:text-white no-underline"
          style={{ color: "white" }}
        >
          Opportunities
        </a>
      </div>
    </nav>
  );
}