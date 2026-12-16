import type { ChangeEvent } from "react";

type BillComponentProp = {
    onHandleSetBill: (cost:number) => void
}

export function BillComponent({onHandleSetBill} : BillComponentProp){

    return(
        <div>
            <label htmlFor="bill">How much was the bill? </label>
            <input type="text" id="bill" onChange={(e: ChangeEvent<HTMLInputElement>)=> onHandleSetBill(Number(e.target.value))}/>
        </div>
    );
}