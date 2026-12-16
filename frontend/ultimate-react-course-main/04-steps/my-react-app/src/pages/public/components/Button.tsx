type ButtonProp = {
  textColor: string;
  bgColor: string;
  onClick: () => void;
  children: React.ReactNode
};

export function Button({ textColor, bgColor, onClick, children }: ButtonProp) {
  return (
    <button
      style={{ backgroundColor: bgColor, color: textColor }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
