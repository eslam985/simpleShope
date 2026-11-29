import { NavLink } from "react-router";

const Card404 = () => {
  return (
    <div className="flex min-h-screen items-center justify-center p-3 selection:bg-indigo-500 selection:text-white md:p-6">
      <div className="w-full max-w-md transform rounded-2xl border border-[#0088ff] bg-[#003462] p-8 text-center shadow-xl transition-all">
        <span className="mb-4 block animate-pulse text-7xl font-black tracking-tight text-amber-500 md:text-8xl">
          404
        </span>

        <h1 className="mb-3 text-2xl font-bold text-white capitalize md:text-3xl">
          Not Found
        </h1>

        <p className="mb-8 text-sm leading-relaxed text-slate-300/60 md:text-base">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <NavLink
          to="/"
          className="w-full cursor-pointer rounded-full bg-[#0088ff] px-8 py-3 font-medium text-white shadow-md transition-colors hover:bg-[#0088ff]/80 sm:w-auto"
        >
          Back to Home
        </NavLink>
      </div>
    </div>
  );
};

export default Card404;
