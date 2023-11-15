import Image from "next/image"

const Chakra = await import(`@public/assets/images/chakras/${Math.floor(Math.random()*7)+1}.png`)

const Loading = ({size = 320, className = ''})=>{

    return(
            <Image
                src={Chakra}
                alt="Loading..."
                objectFit="cover"
                objectPosition="center"
                quality={100}
                width={size}
                height={size}
                priority
                className={`animate-[spin_2s_linear_infinite] ${className}`}
            />
    )
}

export default Loading
