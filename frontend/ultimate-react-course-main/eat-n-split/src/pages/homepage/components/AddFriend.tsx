import { Button } from "./Button";
export function AddFriend() {
  return (
    <form className="bg-orange-50 rounded-lg max-w-sm space-y-3 gap-3 p-3">
      <div className="grid grid-cols-2 items-center gap-4">
        <label htmlFor="name">🧑‍🤝‍🧑 Friend Name</label>
        <input
          className=" bg-white border rounded-md  min-w-0 "
          type="text"
          id="name"
        />
      </div>
      <div className="grid grid-cols-2 items-center gap-4">
        <label htmlFor="img-url">🖼️ Image URL</label>
        <input
          className="bg-white border rounded-md min-w-0 "
          type="text"
          id="img-url"
        />
      </div>
      <div className="pt-3 grid grid-cols-2 items-center gap-4">
        
        <Button className="col-start-2">Add</Button>
        
      </div>
    </form>
  );
}
