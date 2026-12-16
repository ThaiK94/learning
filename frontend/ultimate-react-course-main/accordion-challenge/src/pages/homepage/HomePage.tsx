import { faqs } from "../../data/faqs";
import { Item } from "./component/Item";
import { useState } from "react";

export function HomePage() {

    

    function handleToggle(id : number){

    }
  return (
    <div className="text-center grid grid-cols-1 place-items-center space-y-5 pt-5">
      {faqs.map((faq, i) => (
        <Item num={i+1} title={faq.title} text={faq.text} key={faq.title}/>
      ))}
    </div>
  );
}
