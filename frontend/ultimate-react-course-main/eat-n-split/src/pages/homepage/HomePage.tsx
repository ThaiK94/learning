import { AddFriend } from "./components/AddFriend";
import { Bill } from "./components/Bill";
import { Button } from "./components/Button";
import { Friends } from "./components/Friends";
export function HomePage() {
  return (
    <div className="flex justify-start space-x-20">
      <div className=" max-w-sm space-y-4 ">
        <Friends />
        <AddFriend />
        <div className="flex justify-end">
          <Button className="px-3 mr-3">Add friend</Button>
        </div>
      </div>

      <div className="col-start-2 max-w-lg">
        <Bill />
      </div>
    </div>
  );
}
