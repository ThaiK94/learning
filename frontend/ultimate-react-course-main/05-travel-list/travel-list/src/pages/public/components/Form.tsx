import { type ChangeEvent, useState, type SubmitEvent  } from 'react'
import type { Item } from '../../../types/item';

type FormProps = {
        onAddItem: (item: Item) => void;
    }

export function Form({onAddItem} : FormProps) {

    const [userInput, setUserInput] = useState("");
    const [quantity, setQuantity] = useState(1);
    

    function renderQuantityOption(num : number){
        const options = [];
        for(let i = 1; i<= num; i++){
            options.push(
                <option key={i} value={i}>
                    {i}
                </option>
            )
        }
        return options;
    }

    function handleOnChange(e: ChangeEvent<HTMLInputElement>){
        setUserInput(e.target.value);
    }

    function handleQuantityChange(e: ChangeEvent<HTMLSelectElement>){
        setQuantity(Number(e.target.value));
    }

    function handleFormSubmit(e: SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        if (userInput.trim() === "") return;
        
        onAddItem({id:Date.now(), quantity, description:userInput, checked:false});
        setUserInput("");
        setQuantity(1);

    }

  return (
    <div className="flex justify-center items-center py-5 bg-amber-500">
      <form onSubmit={handleFormSubmit} className="flex flex-row gap-1 ">
        <h1>What do you need for your 🥰 trip?</h1>

        
        <select onChange={handleQuantityChange} name="quantity" value={quantity} id="select-qty" className="border rounded-full">
            {renderQuantityOption(10)}
        </select>
        
        <label htmlFor="item"></label>
        <input onChange={handleOnChange} type="text" value={userInput} placeholder="Enter item" id="item" className="px-2 border rounded-full "/>

        <button type="submit" className="border rounded-full px-2">Add</button>
      </form>
    </div>
  );
}
