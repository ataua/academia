import { ReactNode } from "react"

interface Props {
    children: ReactNode;
    monthName: string;
}

const Month = ( { monthName, children}: Props ): JSX.Element => {

    return (
        <div>
            <div>
                <span className="text-white">
                    { monthName }
                </span>
            </div>
            <div>
                { children }
            </div>
        </div >
    )
}

export default Month
