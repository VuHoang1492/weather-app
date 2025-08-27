import { useEffect, useState } from 'react';
import { formatInTimeZone } from 'date-fns-tz'; // Nhập hàm formatInTimeZone
import './time-counter.scss';

function TimeCounter({ tzOffset }) {
    const [dateString, setDateString] = useState('');


    useEffect(() => {

        if (typeof tzOffset !== 'number') return;

        // Chuyển đổi offset giây thành chuỗi định dạng '+/-HH:mm'
        const offsetHours = tzOffset / 3600;
        const sign = offsetHours >= 0 ? '+' : '-';
        const formattedHours = String(Math.abs(offsetHours)).padStart(2, '0');
        const offsetString = `${sign}${formattedHours}:00`;

        const timeId = setInterval(() => {
            const now = new Date();
            const formattedDate = formatInTimeZone(now, offsetString, 'yyyy-MM-dd HH:mm:ss');
            setDateString(formattedDate);

        }, 1000);

        return () => clearInterval(timeId);
    }, [tzOffset]);

    return (
        <div className='time'>
            {dateString && <span>{dateString}</span>}
        </div>
    );
}

export default TimeCounter;