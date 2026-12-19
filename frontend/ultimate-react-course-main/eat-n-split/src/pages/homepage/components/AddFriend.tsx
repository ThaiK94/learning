import { Button } from "./Button";
import { useState, type ChangeEvent } from "react";
import { type SubmitEvent } from "react";
import type { Friend } from "../../../types/friend";

type AddFriendProp = {
  onAddFriend: (friend: Friend)=> void,
  setShowAddFriend: (bool : boolean)=>void,
}

export function AddFriend({onAddFriend, setShowAddFriend}: AddFriendProp) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");
  

  function handleSubmit(e: SubmitEvent<HTMLFormElement>){
    e.preventDefault();
    if(!name || !image){
      return;
    }

    const id = crypto.randomUUID();
    const newFriend: Friend ={
      id: id,
      name: name,
      image: `${image}?u=${id}`,
      balance: 0
    }
    setName('');
    setImage('https://i.pravatar.cc/48');
    onAddFriend(newFriend);
    setShowAddFriend(false);

  }


  return (
    <form className="bg-orange-50 rounded-lg max-w-sm space-y-3 gap-3 p-3"
    onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 items-center gap-4">
        <label htmlFor="name">🧑‍🤝‍🧑 Friend Name</label>
        <input
          className=" bg-white border rounded-md  min-w-0 "
          type="text"
          id="name"
          value={name}
          onChange={(e: ChangeEvent<HTMLInputElement>)=>setName(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 items-center gap-4">
        <label htmlFor="img-url">🖼️ Image URL</label>
        <input
          className="bg-white border rounded-md min-w-0 "
          type="text"
          id="img-url"
          value={image}
          onChange={(e: ChangeEvent<HTMLInputElement>)=>setImage(e.target.value)}
        />
      </div>
      <div className="pt-3 grid grid-cols-2 items-center gap-4">
        
        <Button onClick={()=>{}} className="col-start-2">Add</Button>
        
      </div>
    </form>
  );
}
