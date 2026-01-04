import "./Button.css";

const Button = ({
    label,
    onClick,
    variant = "primary",
    type= "button",
}) =>{
    return(
        <button type={type} className={`btn ${variant}`} onClick={onClick}>
            {label}
        </button>
    );
};

export default Button;