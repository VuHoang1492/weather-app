import { useEffect, useState } from 'react'
import './card.scss'
import { descriptionMap } from '../../data/DescriptionMap'
import TimeCounter from '../time-counter/TimeCounter'
import Forecast from '../forecast/Forecast'
import Loading from '../loading/Loading'

function Card({ changeBg }) {

    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(null) //thông tin thời tiết hiện tại
    const [forecastData, setForecastData] = useState([])

    const [query, setQuery] = useState('')


    //fetch data với query
    const fetchData = async (q) => {
        try {
            setLoading(true)

            const [todayRes, forecastRes, pollutionRes] = await Promise.all([
                fetch(`${import.meta.env.VITE_API_URL}/weather?q=${q}&units=metric&appid=${import.meta.env.VITE_APP_ID}`),
                fetch(`${import.meta.env.VITE_API_URL}/forecast?q=${q}&units=metric&appid=${import.meta.env.VITE_APP_ID}`),
            ]);
            if (todayRes.ok) {
                const data = await todayRes.json()
                const forceCastData = await forecastRes.json()
                const pollutionData = await fetch(`${import.meta.env.VITE_API_URL}/air_pollution?lat=${data.coord.lat}&lon=${data.coord.lat}&units=metric&appid=${import.meta.env.VITE_APP_ID}`)


                setData({
                    name: data.name,
                    temperature: Math.floor(data.main.temp),
                    icon: data.weather[0].icon,
                    description: data.weather[0].id,
                    humidity: data.main.humidity,
                    wind: data.wind.speed,
                    tzOffset: data.timezone
                })
                changeBg(data.weather[0].main)



                setForecastData({ forecast: forceCastData, airPollution: pollutionData.ok ? await pollutionData.json() : null })

            } else {
                setData(null)
                setForecastData(null)
            }
            setLoading(false)
        } catch (error) {
            console.log("Lỗi khi gọi Api Open Weather: ", error);
            setData(null)
            setForecastData(null)
            setLoading(false)
        }
    }

    useEffect(() => {

        if (!navigator.geolocation) {
            fetchData("Hà Nội")
            return
        }

        const success = async ({ coords }) => {
            try {
                setLoading(true)
                const [todayRes, forecastRes, pollutionRes] = await Promise.all([
                    fetch(`${import.meta.env.VITE_API_URL}/weather?lat=${coords.latitude}&lon=${coords.longitude}&units=metric&appid=${import.meta.env.VITE_APP_ID}`),
                    fetch(`${import.meta.env.VITE_API_URL}/forecast?lat=${coords.latitude}&lon=${coords.longitude}&units=metric&appid=${import.meta.env.VITE_APP_ID}`),
                ]);


                if (todayRes.ok) {
                    const data = await todayRes.json()
                    console.log(data);

                    const forceCastData = await forecastRes.json()
                    const pollutionData = await fetch(`${import.meta.env.VITE_API_URL}/air_pollution?lat=${data.coord.lat}&lon=${data.coord.lat}&units=metric&appid=${import.meta.env.VITE_APP_ID}`)

                    setData({
                        name: data.name,
                        temperature: Math.floor(data.main.temp),
                        icon: data.weather[0].icon,
                        description: data.weather[0].id,
                        humidity: data.main.humidity,
                        wind: data.wind.speed,
                        tzOffset: data.timezone
                    })
                    changeBg(data.weather[0].main)

                    setForecastData({ forecast: forceCastData, airPollution: pollutionData.ok ? await pollutionData.json() : null })


                } else {
                    setData(null)
                    setForecastData(null)
                }
                setLoading(false)
            } catch (error) {
                console.log("Lỗi khi gọi Api Open Weather: ", error);
                setData(null)
                setForecastData(null)
                setLoading(false)
            }

        }

        const error = () => {
            fetchData("Hà Nội")
            return
        }

        navigator.geolocation.getCurrentPosition(success, error)

    }, [])

    const onInputChange = (e) => {
        setQuery(e.target.value)
    }
    const onKeyDown = (e) => {
        if (e.keyCode === 13 && query.trim()) {
            console.log(query);
            fetchData(query)
        }
    }



    return (
        <div className="info-warper" >

            <div className='search-bar'>
                <input type="text" placeholder='Tìm kiếm...' value={query} onChange={onInputChange} onKeyDown={onKeyDown} />
                <i className="bi bi-search" id='btn'></i>
            </div>


            <div className='card-body'>
                {loading ? <Loading /> :
                    <>
                        {
                            data ?
                                <div className='grid'>
                                    <div className='temp-des'>

                                        <div className='icon' style={{ backgroundImage: `url(https://openweathermap.org/img/wn/${data.icon}@2x.png)` }}></div>

                                        <div className='temp-name'>
                                            {data.name}  {data.temperature}°C
                                        </div>

                                        <div className='description'>
                                            {descriptionMap[data.description]}
                                        </div>
                                        <TimeCounter tzOffset={data.tzOffset} />
                                    </div>
                                    <div className='humidity-wind'>
                                        <div>
                                            <i className="bi bi-moisture"></i>
                                            <span>  {data.humidity} %</span>
                                        </div>
                                        <div>
                                            <i className="bi bi-wind"></i>
                                            <span>  {data.wind} m/s</span>
                                        </div>
                                    </div>
                                    <div className='forecast'>
                                        <Forecast data={forecastData} />
                                    </div>
                                </div>

                                :
                                <div className='not-found'>Không có dữ liệu!</div>
                        }
                    </>
                }
            </div>

        </div >
    )
}
export default Card