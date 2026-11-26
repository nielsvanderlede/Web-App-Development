import { useNavigate } from "react-router-dom";
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
    navigateTo?: string;
    size: string;
};

function Button({ text, navigateTo, size, ...props }: ButtonProps) {
    const navigate = useNavigate();
    if(navigateTo == null){
        return (
            <button className={styles[size]} {...props} >
                {text}
            </button>
        );
    }
    return (
        <button onClick={() => navigate(navigateTo)} className={styles[size]}>
            {text}
        </button>
    );
}

export default Button;