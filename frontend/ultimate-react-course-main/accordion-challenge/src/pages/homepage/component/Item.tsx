import { useState, type MouseEvent } from "react";

type ItemProp = {
  title: string;
  text: string;
  num: number;
};

export function Item({ title, text, num }: ItemProp) {
  const [isOpen, setIsOpen] = useState(false);

  function handleIsOpen(e: MouseEvent<HTMLDivElement>) {
    setIsOpen(isOpen=> !isOpen);
  }

  return (
    <div
      onClick={handleIsOpen}
      className="border rounded-l space-y-3 w-md px-4 py-5 "
    >
      <div className="flex justify-between font-bold">
        <p className={isOpen?"text-lime-600": "text-black"}>
          <span className={isOpen? "text-lime-600": "text-gray-400"}>{num}.   </span> {title}{" "}
        </p>
        <p className="pl-5 font-extrabold text-xl">{isOpen ? '-' : '+'}</p>
      </div>
      {isOpen && (
        <div>
          <p>{text}</p>
        </div>
      )}
    </div>
  );
}
