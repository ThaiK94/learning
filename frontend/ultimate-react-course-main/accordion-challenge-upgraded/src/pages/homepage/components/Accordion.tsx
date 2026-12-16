type AccordionProp = {
    onIsOpen: (id:string) => void,
    children: React.ReactNode,
    isOpen: boolean,
    text: string,
    id:string
}

export function Accordion({onIsOpen, children, id, text, isOpen} : AccordionProp){
    return(
        <div className="border rounded-md pl-2 space-y-3" onClick={()=>onIsOpen(id)}>
            {children}
            {isOpen && <p className="pl-5">{text}</p>}
        </div>
    )
}