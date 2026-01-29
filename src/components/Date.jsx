import {format } from "date-fns";
import '../App.css'

const dateObject = new Date();
function DateComponent () {

   const formattedDate = format(dateObject, 'EEEE, dd MMM yyyy • HH:mm:ss')
    console.log (formattedDate);

    return (
        <div className="formattedDate">
            <p>{formattedDate}</p>
            <p> {} </p>
        </div>
    );
};

export default DateComponent;