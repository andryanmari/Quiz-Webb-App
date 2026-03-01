import { Link } from "react-router";

export function Header() {
  return (
    <header className="w-full py-8 px-10 flex justify-start items-center">
     
      <h1 className="text-5xl font-bold tracking-tight text-[#0f172a]">
    <Link to='/'> Quiz.</Link> 
      </h1>
    </header>
  );
}