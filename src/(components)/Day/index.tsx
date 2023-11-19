interface DayProps {
    number: string;
}

const Day = ( { number }: DayProps ) => {
    return (
        <div className="text-white p-2 rounded border-gray-20">
            { number }
        </div>
    )
}

export default Day
