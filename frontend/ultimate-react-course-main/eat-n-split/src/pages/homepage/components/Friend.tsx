import type { Friend } from "../../../types/friend";
import { Button } from "./Button";

type FriendProp = {
  friend: Friend;
};

export function Friend({ friend }: FriendProp) {
  return (
    <li className="flex justify-start items-center">
      <img className="pr-3 rounded-full max-w-full h-auto" src={friend.image} alt={friend.name} />
      <div className="flex-auto max-w-3xs">
        <h3 className="font-bold">{friend.name}</h3>
        {friend.balance < 0 && (
          <p className="text-red-500">
            You owe {friend.name} {friend.balance}$
          </p>
        )}
        {friend.balance > 0 && (
          <p className="text-green-500">
            {friend.name} owes you {friend.balance}$
          </p>
        )}
        {friend.balance === 0 && (
          <p className="">You and {friend.name} are even!</p>
        )}
      </div>
      <Button className="px-3">Select</Button>
      
    </li>
  );
}
