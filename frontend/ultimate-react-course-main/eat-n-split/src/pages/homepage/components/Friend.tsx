import type { Friend as FriendType } from "../../../types/friend";
import { Button } from "./Button";

type FriendProp = {
  friend: FriendType;
  onSelectedFriend: (selectedFriend: FriendType) => void,
  selectedFriend: FriendType | null
};

export function Friend({ friend, onSelectedFriend, selectedFriend }: FriendProp) {

  const isSelected =  selectedFriend?.id == friend.id;

  function handleOnSelectedFriend(){
    onSelectedFriend(friend);

  }


  return (
    <li className={`flex justify-start hover:bg-orange-50 items-center ${isSelected && "bg-orange-50"}`}>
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
      <Button onClick={handleOnSelectedFriend} className="px-3 ml-3">{isSelected ? "Close" : "Selected"}</Button>
    </li>
  );
}
