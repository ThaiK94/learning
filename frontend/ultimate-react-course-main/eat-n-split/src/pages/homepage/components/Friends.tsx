import { friends } from "../../../data/friends";
import { Friend } from "./Friend";
export function Friends(){
    return(
        <ul className="space-y-5 px-3">
            {friends.map(friend=>(
                <Friend friend = {friend} key={friend.id}/>
            ))}
        </ul>
        
    );
}