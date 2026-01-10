import axios from 'axios';
import { useState } from 'react';

export default function ProjectDetail() {
    const [ formData, setFormData ] = useState({
        organization: '',
        project:'',
        repositoryId: '',
        commitId: ''
    });

    const { organization, project, repositoryId, commitId } = formData;

    const onChange = (e: { target: { name: any; value: any; }; }) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://127.0.0.1:5000/azure_inquiry', formData);
            console.log('Form Data Submitted:', response.data);
        } catch (error) {
            console.error('Error adding booking:', error);
        }
    };

    return (
        <div className='container text-left' style={{ margin: '80px 300px'}}>
            <form className='align-content-start form' onSubmit={handleSubmit}>
                <div className="row mb-3">
                    <label htmlFor="organization" className="col-sm-2 col-form-label">Organization</label>
                    <div className="col-sm-6">
                        <input type="text" className="form-control" name="organization" value={organization} onChange={onChange}/>
                    </div>
                </div>
                <div className="row mb-3">
                    <label htmlFor="project" className="col-sm-2 col-form-label">Project test</label>
                    <div className="col-sm-6">
                        <input type="text" className="form-control" name="project" value={project} onChange={onChange}/>
                    </div>
                </div>
                <div className="row mb-3">
                    <label htmlFor="repositoryId" className="col-sm-2 col-form-label">Repository Identity</label>
                    <div className="col-sm-6">
                        <input type="text" className="form-control" name="repositoryId" value={repositoryId} onChange={onChange}/>
                    </div>
                </div>
                <div className="row mb-3">
                    <label htmlFor="commitId" className="col-sm-2 col-form-label">Commit Id</label>
                    <div className="col-sm-6">
                        <input type="text" className="form-control" name="commitId" value={commitId} onChange={onChange}/>
                    </div>
                </div>
                {/* <div className="row mb-3">
                    <label htmlFor="pat" className="col-sm-2 col-form-label">PAT</label>
                    <div className="col-sm-6">
                        <input type="text" className="form-control" name="pat" value={pat} onChange={onChange}/>
                    </div>
                </div> */}
                <button type="submit" className="btn btn-primary">Submit</button>
                <button type="submit" className="btn btn-primary">Back</button>
            </form>
        </div>
    )
}
