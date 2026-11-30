import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

function parseLocalDate(value) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
}
function SameDay(day1, day2)
{
    return day1 && day2 && 
    day1.getFullYear() ==  day2.getFullYear()  &&
     day1.getMonth() ==  day2.getMonth() &&
     day1.getDate() == day2.getDate();
}
function Calendar({ bookedRange = [],selectedDate, onSelectedDate }) {

    let dates = Array.isArray(selectedDate)? selectedDate : []
  
    const bookedIntervals = bookedRange
        .filter(({ from, to }) => from && to)
        .map(({ from, to }) => ({ start: parseLocalDate(from), end: parseLocalDate(to) }));
    
        const isBooked = (date) => bookedIntervals.some(({ start, end }) =>
        date >= start && date <= end
    );
    function handleChangeDate(date,e)
    {
        if(!date) return

        if(e && (e.ctrlKey))
        {
            let isExist = selectedDate.some(d => SameDay(d,date))
            if(isExist)
            {
                onSelectedDate(selectedDate.filter(d=> !SameDay(d,date)))
            }
            else{
                onSelectedDate([...selectedDate,date])
            }
        }
        else{
            onSelectedDate([date])
        }
    }
    return (
        <div className="calendar">
            <h3 id="fitting-calendar-title">Оберіть дату примірки</h3>
            <DatePicker
                selected={dates[dates.length - 1] || null}
                onChange={handleChangeDate}            
                inline
                calendarStartDay={1}
                dateFormat="dd.MM.yyyy"
                ariaLabelledBy="fitting-calendar-title"
                excludeDateIntervals={bookedIntervals}
                dayClassName={(date) =>{if(isBooked(date)) return 'day-booked';
                    if(dates.some(d => SameDay(d,date))) return'react-datepicker__day--selected';
                    return undefined}}
            />
            {dates.length > 0 && (
                <p className="calendar-selection">
                    Обрана дата: {dates.map(d => new Intl.DateTimeFormat('uk-UA', {
                        day: 'numeric', month: 'long', year: 'numeric',
                    }).format(d))}
                </p>
            )}
            {bookedIntervals.length > 0 && (
                <p className="calendar-legend"><span aria-hidden="true" /> Дати вже заброньовані</p>
            )}
        </div>
    );
}

export default Calendar;
