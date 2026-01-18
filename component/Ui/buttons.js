import Link from "next/link"; //like navigate in reactjs

// import design from "./button.module.css";

function Button(props) {
  if (props.link) {
    return (
      <Link
        href={props.link}
        className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        {props.children}
      </Link>
    );
  }

  return (
    <button
      className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
}

export default Button;
