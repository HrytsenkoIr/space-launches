import { useLocation, useNavigate } from "react-router";

function BackButton() {
    const navigate = useNavigate();
    const location = useLocation();
    const hasHistory = location.key !== "default";

    const handleClick = () => {
        if (hasHistory) {
            navigate(-1);
        } else {
            navigate("/", { replace: true });
        }
    };

    return (
        <button type="button" className="back-button" onClick={handleClick}>
            ← Назад
        </button>
    );
}

export default BackButton;
