function Button({ children, className = '', ...props }) {
    return (
        <button
            className={`rounded-lg bg-primary px-8 py-2.5 font-medium text-white shadow transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;