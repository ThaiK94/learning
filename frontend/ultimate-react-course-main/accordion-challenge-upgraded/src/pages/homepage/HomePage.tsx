import { Accordion } from "./components/Accordion";
import { useState } from "react";
import { faqs } from "../../data/faqs";
export function HomePage(){
    const [isOpen, setIsOpen] = useState<string | null>(null);
    
    function handleIsOpen(id: string){
        setIsOpen(prev=>(
            prev == id ? null : id
        ));
    }
    return(
        <div className="space-y-3 w-full max-w-md mx-auto">
            {faqs.map((item, index)=>(
                
                <Accordion onIsOpen = {handleIsOpen} id={item.title} key={item.title} isOpen = {item.title===isOpen} text={item.text}>
                    
                    <p className={`font-bold ${item.title===isOpen ? ` text-green-400 border-t-2 border-t-green-400`: ``}`}><span className="pr-3">{index+1}</span>{item.title}</p>
                    
                </Accordion>
            ))}
        </div>
    );
}