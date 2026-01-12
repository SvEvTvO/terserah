import React from 'react'

function Consultation() {
    
    return (        
        <div>
            <>
                <main>
                    {/* S: Header */}
                    <header className="jumbotron">
                        <div className="container">
                            <h1 className="display-4">Request Consultation</h1>
                        </div>
                    </header>
                    {/* E: Header */}
                    <div className="container">
                        <form action="">
                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <div className="d-flex align-items-center mb-3">
                                            <label htmlFor="disease-history" className="mr-3 mb-0">
                                                Do you have disease history ?
                                            </label>
                                            <select className="form-control-sm">
                                                <option value="yes">Yes, I have</option>
                                                <option value="no">No</option>
                                            </select>
                                        </div>
                                        <textarea
                                            id="disease-history"
                                            className="form-control"
                                            cols={30}
                                            rows={10}
                                            placeholder="Describe your disease history"
                                            defaultValue={""}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <div className="d-flex align-items-center mb-3">
                                            <label htmlFor="current-symptoms" className="mr-3 mb-0">
                                                Do you have symptoms now ?
                                            </label>
                                            <select className="form-control-sm">
                                                <option value="yes">Yes, I have</option>
                                                <option value="no">No</option>
                                            </select>
                                        </div>
                                        <textarea
                                            id="current-symptoms"
                                            className="form-control"
                                            cols={30}
                                            rows={10}
                                            placeholder="Describe your current symptoms"
                                            defaultValue={""}
                                        />
                                    </div>
                                </div>
                            </div>
                            <button className="btn btn-primary">Send Request</button>
                        </form>
                    </div>
                </main>
                {/* S: Footer */}
                <footer>
                    <div className="container">
                        <div className="text-center py-4 text-muted">
                            Copyright © 2021 - Web Tech ID
                        </div>
                    </div>
                </footer>
            </>

        </div>
    )
}

export default Consultation