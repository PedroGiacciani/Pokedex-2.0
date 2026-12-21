import { useNavigate } from 'react-router-dom';
import './BattlePage.css'

const BattlePage = () => {
    const navigate = useNavigate()
    
    const handleBackButtonClick = () => {
        navigate(-1)
    }

    return (  
        <div className="battle-page">
            <button className="btn-back" onClick={handleBackButtonClick}>
                <i className="fa-solid fa-caret-left"></i>Back
            </button>
            <h1>Page not avaible</h1>
            <p>Still in development...</p>
        </div>        
    );
}
 
export default BattlePage;