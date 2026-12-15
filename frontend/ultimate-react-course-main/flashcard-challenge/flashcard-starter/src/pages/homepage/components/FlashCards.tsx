
import { type Questions } from "../../../types/questions"
import { type MouseEvent } from "react";

type FlashCardProps = {
    q: Questions,
    isOpen: boolean,
    onToggle: () => void
}

export function FlashCard({q, isOpen, onToggle}: FlashCardProps) {
    

    function handleSelected(e: MouseEvent<HTMLDivElement>){
        onToggle();

    }

  return (
    <div className= "border max-w-xl rounded-full" onClick={handleSelected}>
        <p>
            <p>{isOpen ? q.answer : q.question}</p>

        </p>
        
    </div>
    
)
}
