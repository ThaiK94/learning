import type { Friend as FriendType } from "../../../types/friend";
import { Button } from "./Button";

type FriendProp = {
  friend: FriendType;
  onSelectedFriend: (selectedFriend: FriendType) => void
};

export function Friend({ friend, onSelectedFriend }: FriendProp) {

  function handleOnSelectedFriend(){
    onSelectedFriend(friend);
  }

  return (
    <li className="flex justify-start items-center">
      <img
        className="pr-3 rounded-full max-w-full h-auto"
        src={friend.image}
        alt={friend.name}
      />
      <div className="flex-auto max-w-md">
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
      <Button onClick={handleOnSelectedFriend} className="px-3 ml-3">Select</Button>
    </li>
  );
}
