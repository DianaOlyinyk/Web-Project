import DatePicker from 'react-datepicker';

function Calendar() {
    return (
        <div className="calendar">
            <h3>Календар</h3>
            <DatePicker
                selected={new Date()}
                onChange={(date) => console.log(date)}
                inline
            />
        </div>
    );
}

export default Calendar;