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

  function handleSelectedFriend(friend: Friend){
    setSelectedFriend(friend);
  }

  function handleShowAddFriend(){
    setShowAddFriend(prev => !prev);
  }

  function handleAddFriend(friend: Friend){
    setFriendsList(prev=>[...prev, friend]);
  }

  return (
    <div className="flex justify-start space-x-20 max-w-full">
      <div className=" max-w-md space-y-4 ">
        <Friends friends={friendsList} onSelectedFriend = {handleSelectedFriend}/>
        {showAddFriend && <AddFriend onAddFriend = {handleAddFriend} setShowAddFriend = {setShowAddFriend}/>}
        <div className="flex justify-end">
          <Button className="px-3 mr-3" onClick={handleShowAddFriend}>{showAddFriend == false ? "Add friend" : "Close"}</Button>
        </div>
      </div>

      <div className="col-start-2 max-w-lg">
        <Bill selectedFriend ={selectedFriend}/>
      </div>
    </div>
  );
}
