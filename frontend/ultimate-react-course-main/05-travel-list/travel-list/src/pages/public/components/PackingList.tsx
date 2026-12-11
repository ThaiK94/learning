import { type Item } from "../../../types/item";
import { type ChangeEvent, type MouseEvent } from "react";
type PackingListProp = {
  items: Item[];
  onDeleteItem: (id: number) => void,
  onDeleteAll: () => void,
  onChecked: (id:number, isChecked: boolean) => void
};

export function PackingList({ items, onDeleteItem, onDeleteAll, onChecked }: PackingListProp) {

  function handleDelete(e: MouseEvent<HTMLButtonElement>) {
    onDeleteItem(Number(e.currentTarget.value));
  }
  

  return (
    <div className="py-4 bg-cyan-50 px-auto space-y-20">
      <div>
        <ul className="grid grid-cols-4 space-y-4">
          {items.map((item) => (
            <li key={item.id} className="space-x-1 text-center">
              <input type="checkbox" onChange={(e)=>onChecked(item.id, e.currentTarget.checked)}/>
              <span>{item.quantity}</span>
              <span className="pr-1">{item.description}</span>
              <button
                type="button"
                onClick={handleDelete}
                className="cursor-pointer"
                value={item.id}
              >
                ❌
              </button>
              
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center gap-3">
          <button className="border rounded-full p-1 cursor-pointer">Sort By Input Order</button>
          <button onClick={onDeleteAll} type="button" className="border rounded-full p-1 cursor-pointer">Clear List</button>
      </div>
    </div>
  );
}
