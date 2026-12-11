import type { Item } from "../../types/item";
import { Form } from "./components/Form";
import { Logo } from "./components/Logo";
import { PackingList } from "./components/PackingList";
import { Stats } from "./components/Stats";
import { useState } from 'react'

export function HomePage(){
    const [ items, setItems ] = useState<Item[]>([]);


    function onAddItem(item: Item ){
        setItems([...items, item]);
    }

    function onDeleteItem(id:number){
        setItems(items.filter((item) => item.id !== id));
    }

    function onDeleteAll(){
        setItems([]);
    }

    function onChecked(id: number, isChecked: boolean){
        
        setItems(
            items.map((item)=>{
                if(item.id === id){
                    return {...item, checked: isChecked}
                }
                return item;
            })
        );
    }

    return(
        <>
            <Logo />
            <Form onAddItem = {onAddItem} />
            <PackingList onChecked = {onChecked} items = {items} onDeleteItem = {onDeleteItem} onDeleteAll = {onDeleteAll}/>
            <Stats items = {items}/>
        </>
    );
}