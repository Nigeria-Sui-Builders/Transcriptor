const buttonVariants = {
    primary:
        'bg-primary py-4 text-text cursor-pointer rounded-xl font-bold disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center gap-2',
}
export type ButtonVariant = keyof typeof buttonVariants

interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
}
export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    className = '',
    ...props
}) => {
    return (
        <button
            className={`${buttonVariants[variant]} ${className}`}
            {...props}
        >
            {props.children}
        </button>
    )
}