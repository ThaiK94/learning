type ButtonProp = {
  children: React.ReactNode;
  className: string
};

export function Button({ children, className }: ButtonProp) {
  return (
    <button className={`bg-amber-500 py-1 rounded-md font-bold ${className}`}>
      {children}
    </button>
  );
}
