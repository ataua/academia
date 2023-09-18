import Month from "../../components/Month"
import Day from "../../components/Day"

const Home = () => {
    return (
        <div>
            <Month monthName='Setembro'>
                <div className='flex flex-row p-4 gap-2'>
                    <Day number="01" />
                    <Day number="02" />
                    <Day number="03" />
                    <Day number="04" />
                    <Day number="05" />
                </div>
                <div className='flex flex-row p-4 gap-2'>
                    <Day number="07" />
                    <Day number="08" />
                    <Day number="09" />
                    <Day number="10" />
                    <Day number="11" />
                </div>
            </Month>
        </div>
    )
}

export default Home
