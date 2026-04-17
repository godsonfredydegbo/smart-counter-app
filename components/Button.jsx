function Button ({text, onClick}) {
    return (
        <button
            onClick={onClick}
            className="btn btn-primary transition transform hover:scale-105"
        >
            {text}
        </button>
    )
}

export default Button