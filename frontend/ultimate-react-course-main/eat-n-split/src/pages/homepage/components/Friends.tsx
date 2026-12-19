import {type Friend as FriendType } from "../../../types/friend";
import { Friend } from "./Friend";


type FriendsProp = {
    friends: FriendType[],
    onSelectedFriend: (friend: FriendType)=> void,
    selectedFriend: FriendType | null
}

export function Friends({friends, onSelectedFriend, selectedFriend}: FriendsProp){
    

    return(
        <ul className="space-y-5 px-3">
            {friends.map(friend=>(
                <Friend friend = {friend} key={friend.id} onSelectedFriend={onSelectedFriend} selectedFriend = {selectedFriend}/>
            ))}
        </ul>
        
    );
}