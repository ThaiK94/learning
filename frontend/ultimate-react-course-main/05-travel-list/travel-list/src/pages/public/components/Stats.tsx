import { useState } from "react";
import type { Item } from "../../../types/item";

type StatsProp = {
  items : Item[]
}

export function Stats({items}: StatsProp) {
  
  const itemTotal = items.length;
  const itemsPacked= items.filter((item) => item.checked).length;

  
  const itemPercentagePacked = itemTotal==0?0: Math.round((itemsPacked/itemTotal)*100);

  return (
    <>
        <div className="text-center py-4 bg-blue-400">
          <span>{`You have ${itemTotal} on your list, and you already packed ${itemsPacked} (${itemPercentagePacked}%)`}</span>
        </div>
    </>
  );
}
