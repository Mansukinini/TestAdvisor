import { useNavigate } from 'react-router-dom';

function Home() {    
    const navigate = useNavigate();

    const handleButtonClick = () => {
        navigate('/project-detail');
    };

    return (
        <>
        <div className='container-fluid'>
            <div className="ptrs-login-box card">
                <div className="container text-center" >
                    <h1>Welcome to TestAdvisor</h1>
                    <div >
                        <button className='btn btn-primary' onClick={handleButtonClick}>
                            New Project
                        </button>
                    </div>
                    <div >
                        <button className='btn btn-primary' onClick={handleButtonClick}>
                            Existing Project
                        </button>
                    </div>
                </div>                
            </div>
        </div>            
        </>
    );
}

export default Home
