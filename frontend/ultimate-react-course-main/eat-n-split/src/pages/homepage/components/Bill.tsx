import type { Friend } from "../../../types/friend";
import { Button } from "./Button";

type BillProp = {
  selectedFriend: Friend
}

export function Bill({selectedFriend}: BillProp) {
  const row = "grid grid-cols-2 items-center gap-4";
  const field = "min-w-0 rounded-md border bg-white px-2 ";
  return (
    <form className="space-y-4 bg-orange-50 p-3 ">
      <h2 className="font-bold text-3xl">Split a bill with X</h2>

      <div className={row}>
        <label htmlFor="bill">💸 Bill Value</label>
        <input className={field} type="text" />
      </div>
      <div className={row}>
        <label htmlFor="expenses">💁 Your expenses</label>
        <input className={field} type="text" />
      </div>

      <div className={row}>
        <label htmlFor="other_expenses">👯 {selectedFriend ? `${selectedFriend.name}`: "X"} expenses</label>
        <input className={field} type="text" disabled/>
      </div>

      <div className={row}>
        <label htmlFor="">🤑 Who is paying the bill?</label>
        <select name="" id="" className={`field ${`text-center bg-white`}`}>
          <option value="user">You</option>
          <option value="X">X</option>
        </select>
      </div>

      <div className={row}>
        <Button className={`field ${`col-start-2`}`}>Split Bill</Button>
      </div>
    </form>
  );
}
