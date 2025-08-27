import { useState } from 'react'
import Card from '../card/Card'
import './background.scss'
import { BackgroundMap } from '../../data/BackgroundMap'

function Background() {


    const [backgroundUrl, setBackgroundUrl] = useState(`/images/${BackgroundMap["Clear"]}`)

    const handleChangeBackground = (type) => {
        console.log(type);
        setBackgroundUrl(`/images/${BackgroundMap[type]}`)
    }

    return (
        <div className="backgound-container" style={{ backgroundImage: `url(${backgroundUrl})` }}>
            <Card changeBg={handleChangeBackground} />
        </div>
    )
}

export default Background