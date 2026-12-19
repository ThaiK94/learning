import type { Friend } from "../../../types/friend";
import { Button } from "./Button";
import { useState, type ChangeEvent, type SubmitEvent } from "react";

type BillProp = {
  selectedFriend: Friend | null;
  onYourExpense: (expense: number) => void;
  onOtherExpense: (expense: number) => void;
  yourExpense: number;
  otherExpense: number;
  setFriendsList: React.Dispatch<React.SetStateAction<Friend[]>>;
};

export function Bill({
  selectedFriend,
  onOtherExpense,
  onYourExpense,
  otherExpense,
  yourExpense,
  setFriendsList,
}: BillProp) {
  const [isYouPay, setIsYouPay] = useState(true);
  const [totalBill, setTotalBill] = useState(0);

  const row = "grid grid-cols-2 items-center gap-4";
  const field = "min-w-0 rounded-md border bg-white px-2 ";

  function handleWhosPaying(e: ChangeEvent<HTMLSelectElement>) {
    if (e.target.value != "user") {
      setIsYouPay(false);
    } else {
      setIsYouPay(true);
    }
  }

  function onYourExpenseChange(e: ChangeEvent<HTMLInputElement>) {
    onYourExpense(Number(e.target.value));
    onOtherExpense(Number(totalBill - Number(e.target.value)));
  }

  function onOtherExpenseChange(e: ChangeEvent<HTMLInputElement>) {
    onOtherExpense(Number(e.target.value));
    onYourExpense(Number(totalBill - Number(e.target.value)));
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setFriendsList((prev) =>
      prev.map((friend) => {
        if (friend.id === selectedFriend?.id) {
          if(isYouPay){
            return {...friend, balance: friend.balance+otherExpense};
          }else{
            return {...friend, balance: friend.balance-yourExpense}
          }
          
        } else {
          return friend;
        }
      }),
    );
    onOtherExpense(0);
    onYourExpense(0);
  }

  return (
    <form className="space-y-4 bg-orange-50 p-3" onSubmit={handleSubmit}>
      <h2 className="font-bold text-3xl">
        Split a bill with {selectedFriend ? `${selectedFriend.name}` : "X"}
      </h2>

      <div className={row}>
        <label htmlFor="bill">💸 Bill Value</label>
        <input
          className={field}
          type="text"
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setTotalBill(Number(e.target.value))
          }
          value={totalBill}
        />
      </div>
      <div className={row}>
        <label htmlFor="expenses">💁 Your expenses</label>
        <input
          className={field}
          type="text"
          value={yourExpense}
          disabled={!isYouPay}
          onChange={onYourExpenseChange}
        />
      </div>

      <div className={row}>
        <label htmlFor="other_expenses">
          👯 {selectedFriend ? `${selectedFriend.name}` : "X"} expenses
        </label>
        <input
          className={field}
          value={otherExpense}
          type="text"
          disabled={isYouPay}
          onChange={onOtherExpenseChange}
        />
      </div>

      <div className={row}>
        <label htmlFor="">🤑 Who is paying the bill?</label>
        <select
          name=""
          id=""
          className={`field ${`text-center bg-white`}`}
          onChange={handleWhosPaying}
        >
          <option value="user">You</option>
          <option value="X">{selectedFriend?.name}</option>
        </select>
      </div>

      <div className={row}>
        <Button onClick={() => {}} className={`field ${`col-start-2`}`}>
          Split Bill
        </Button>
      </div>
      
    </form>
  );
}
