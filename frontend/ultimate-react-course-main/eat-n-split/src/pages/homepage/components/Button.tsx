type ButtonProp = {
  children: React.ReactNode;
  className: string,
  onClick: ()=> void
};

export function Button({ children, className, onClick }: ButtonProp) {
  return (
    <button className={`bg-amber-500 py-1 rounded-md font-bold ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
