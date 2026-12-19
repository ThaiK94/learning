import type { Friend } from "../../types/friend";
import { AddFriend } from "./components/AddFriend";
import { Bill } from "./components/Bill";
import { Button } from "./components/Button";
import { Friends } from "./components/Friends";
import { useState } from "react";
import { friends } from "../../data/friends";

export function HomePage() {
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friendsList, setFriendsList] = useState<Friend[]>(friends);
  const [selectedFriend, setSelectedFriend] = useState<null | Friend>(null);
  const [yourExpense, setYourExpense] = useState(0);
  const [otherExpense, setOtherExpense] = useState(0);
  

  function handleYourExpense(num: number){
    setYourExpense(num);
  }



  function handleOtherExpense(num: number){
    setOtherExpense(num);
  }

  function handleSelectedFriend(friend: Friend) {
    if (selectedFriend?.id === friend.id) {
      setSelectedFriend(null);
    } else {
      setSelectedFriend(friend);
    }
    setShowAddFriend(false);
  }

  function handleShowAddFriend() {
    setShowAddFriend((prev) => !prev);
  }

  function handleAddFriend(friend: Friend) {
    setFriendsList((prev) => [...prev, friend]);
  }

  return (
    <div className="flex justify-start space-x-20 max-w-full">
      <div className=" max-w-md space-y-4 ">
        <Friends
          friends={friendsList}
          onSelectedFriend={handleSelectedFriend}
          selectedFriend={selectedFriend}
        />
        {showAddFriend && (
          <AddFriend
            onAddFriend={handleAddFriend}
            setShowAddFriend={setShowAddFriend}
          />
        )}
        <div className="flex justify-end">
          <Button className="px-3 mr-3" onClick={handleShowAddFriend}>
            {showAddFriend == false ? "Add friend" : "Close"}
          </Button>
        </div>
      </div>

      <div className="col-start-2 max-w-lg">
        {selectedFriend && (
          <Bill
            selectedFriend={selectedFriend}
            yourExpense={yourExpense}
            otherExpense={otherExpense}
            onOtherExpense={handleOtherExpense}
            onYourExpense={handleYourExpense}
            setFriendsList={setFriendsList}
          />
        )}
      </div>
    </div>
  );
}
