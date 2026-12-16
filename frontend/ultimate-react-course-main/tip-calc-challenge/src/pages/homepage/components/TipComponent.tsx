type TipComponentProp = {
  children: React.ReactNode,
  id:string,
  onHandleService: (serviceTip: number, id: string)=> void
};

export function TipComponent({ children, id, onHandleService }: TipComponentProp) {
    function handleOnChange(e: React.ChangeEvent<HTMLSelectElement>){
        onHandleService(Number(e.target.value), id) ;
    }

  return (
    <div>
      {children}
      <select id={id} onChange={handleOnChange}>
        <option value="0">Dissatisfied</option>
        <option value=".05">It was okay (5%)</option>
        <option value=".1">It was good (10%)</option>
        <option value=".2">Absolutely amazing! (20%)</option>
      </select>
    </div>
  );
}
