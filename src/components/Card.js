const date = new Date();
const fulldate = date.getDate();
const month = date.getMonth();
const currentYear = date.getFullYear();
function Card(props) {
    return (
        <div className="card">
            <h3 className="cardtitle">{props.name} </h3>
            <p className="carddesc">{props.title} </p>
            <p className="carddesc">{props.desc} </p>
        </div>
    );
}
export default Card;
