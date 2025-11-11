import style from "#/components/Wrapper.module.css"
import * as React from "react";

export interface WrapperProps {
    children?: React.ReactNode[] | undefined
}

export default function Wrapper({children}:WrapperProps) {
    return(
        <div className={style.wrapper}>
            {
                children
            }
        </div>
    )
}