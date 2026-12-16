import { BillComponent } from "./components/BillComponent";
import { TipComponent } from "./components/TipComponent";
import { useState } from "react";

type userService = {
  id: string;
  serviceTip: number;
};

export function HomePage() {
  const [bill, setBill] = useState<number | 0>(0);
  const [userService, setUserService] = useState<userService[]>([]);
  const totalTip = Math.round((((userService.reduce((acc, user) => acc+user.serviceTip, 0))/2) * bill) * 100)/100;

  function handleService(serviceTip: number, id: string) {
    setUserService((prev) => {
      const exists = prev.some((user) => user.id === id);

      if (exists) {
        return prev.map((user) => (user.id === id ? { ...user, serviceTip } : user));
      }

      return [...prev, { id, serviceTip }];
    });
  }

  function handleSetBill(cost: number) {
    setBill((prev) => cost);
  }


  return (
    <div>
      <BillComponent onHandleSetBill={handleSetBill} />
      <TipComponent id={"1"} onHandleService = {handleService}>
        <label htmlFor="1">How did you like your service?</label>
      </TipComponent>
      <TipComponent id={"2"} onHandleService = {handleService}>
        <label htmlFor="2">How did your friend like the service?</label>
      </TipComponent>
      <br />
      <span>You pay ${bill+totalTip} (${bill} + ${totalTip})</span>
    </div>
  );
}
