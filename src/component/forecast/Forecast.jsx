import { convertUtcToLocal } from '../../helper/covertUTCtoLocal';
import './forecast.scss'

function Forecast({ data }) {




    const entries = Object.entries(data.airPollution?.list[0].components) || []
    if (!data) return <div>Không có dữ liệu!</div>
    return (
        <div className='forecast-wrap'>
            <div className="forecast-temp">
                {data.forecast.list.map((o, i) => {
                    return (
                        <div className='forecast-temp_item' key={i}>
                            <div className='hour'>
                                {convertUtcToLocal(o.dt_txt, data.forecast.city.timezone).toLocaleString([], {
                                    hour: '2-digit',
                                    hour12: true
                                })}
                            </div>

                            <div className='icon' style={{ backgroundImage: `url(https://openweathermap.org/img/wn/${o.weather[0].icon}@2x.png)` }}></div>


                            {`${Math.floor(o.main.temp)}°C`}

                        </div>
                    )
                })}
            </div>
            <div className='air-polution'>
                {data.airPollution && entries.map((o, i) => {
                    return (
                        <div className='item'>
                            <div className='title'>{o[0].toUpperCase()}</div>
                            <div className='value'>{o[1]}</div>
                        </div>
                    )
                })
                }
            </div>
        </div>
    )
}

export default Forecast