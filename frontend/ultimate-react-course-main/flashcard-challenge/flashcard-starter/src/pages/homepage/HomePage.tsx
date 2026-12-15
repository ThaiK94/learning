import { FlashCard } from "./components/FlashCards";
import { questions } from "../../data/questions";
import { useState } from "react";

export function HomePage() {
  const [openId, setOpenId] = useState<number | null>(null);
  function handleToggle(id: number) {
    setOpenId((prev) => (prev === id ? null : id));
  }
  return (
    <div>
      <h1>HELLO WORLD</h1>
      <div>
        {questions.map((q) => (
          <FlashCard q={q} key={q.id} onToggle={()=> handleToggle(q.id)} isOpen = {openId===q.id}/>
        ))}
      </div>
    </div>
  );
}
