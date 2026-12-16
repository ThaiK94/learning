type ButtonProp = {
  textColor: string;
  bgColor: string;
  onClick: () => void;
  text: string;
};

export function Button({ textColor, bgColor, onClick, text }: ButtonProp) {
  return (
    <button
      style={{ backgroundColor: bgColor, color: textColor }}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
