import React from 'react'
import HomeNavbar from '../../Components/HomeNavbar'

function Dashboard() {
    const handleRegisterConsultation = () => {
        window.location.href = '/consultation';
    }

    return (
        <div>
            <HomeNavbar />

            <main>
                {/* S: Header */}
                <header className="jumbotron">
                    <div className="container">
                        <h1 className="display-4">Dashboard</h1>
                    </div>
                </header>
                {/* E: Header */}
                <div className="container">
                    {/* S: Consultation Section */}
                    <section className="consultation-section mb-5">
                        <div className="section-header mb-3">
                            <h4 className="section-title text-muted">My Consultation</h4>
                        </div>
                        <div className="row">
                            {/* S: Link to Request Consultation */}
                            <div className="col-md-4">
                                <div className="card card-default">
                                    <div className="card-header">
                                        <h5 className="mb-0">Consultation</h5>
                                    </div>
                                    <div className="card-body">
                                        <a href="">+ Request consultation</a>
                                    </div>
                                </div>
                            </div>
                            {/* E: Link to Request Consultation */}
                            {/* S: Society Consultation Box (Pending) */}
                            <div className="col-md-4">
                                <div className="card card-default">
                                    <div className="card-header border-0">
                                        <h5 className="mb-0">Consultation</h5>
                                    </div>
                                    <div className="card-body p-0">
                                        <table className="table table-striped mb-0">
                                            <tbody>
                                                <tr>
                                                    <th>Status</th>
                                                    <td>
                                                        <span className="badge badge-info">Pending</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th>Disease History</th>
                                                    <td className="text-muted">-</td>
                                                </tr>
                                                <tr>
                                                    <th>Current Symptoms</th>
                                                    <td className="text-muted">flu and cough</td>
                                                </tr>
                                                <tr>
                                                    <th>Doctor Name</th>
                                                    <td className="text-muted">-</td>
                                                </tr>
                                                <tr>
                                                    <th>Doctor Notes</th>
                                                    <td className="text-muted">-</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                            {/* E: Society Consultation Box (Pending) */}
                            {/* S: Society Consultation Box (Accepted) */}
                            <div className="col-md-4">
                                <div className="card card-default">
                                    <div className="card-header border-0">
                                        <h5 className="mb-0">Consultation</h5>
                                    </div>
                                    <div className="card-body p-0">
                                        <table className="table table-striped mb-0">
                                            <tbody>
                                                <tr>
                                                    <th>Status</th>
                                                    <td>
                                                        <span className="badge badge-primary">Accepted</span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th>Disease History</th>
                                                    <td className="text-muted">diabetes</td>
                                                </tr>
                                                <tr>
                                                    <th>Current Symptoms</th>
                                                    <td className="text-muted">flu</td>
                                                </tr>
                                                <tr>
                                                    <th>Doctor Name</th>
                                                    <td className="text-muted">Dr. Ratna Pradipta</td>
                                                </tr>
                                                <tr>
                                                    <th>Doctor Notes</th>
                                                    <td className="text-muted">ok</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                            {/* E: Society Consultation Box (Accepted) */}
                        </div>
                    </section>
                    {/* E: Consultation Section */}
                    {/* S: List Vaccination Section */}
                    <section className="consultation-section mb-5">
                        <div className="section-header mb-3">
                            <h4 className="section-title text-muted">My Vaccinations</h4>
                        </div>
                        <div className="section-body">
                            <div className="row mb-4">
                                {/* S: First Vaccination info */}
                                <div className="col-md-12">
                                    <div className="alert alert-warning">
                                        Your consultation must be approved by doctor to get the vaccine.
                                    </div>
                                </div>
                                {/* E: First Vaccination info */}
                                {/* S: Link to Register First Vaccination */}
                                <div className="col-md-4">
                                    <div className="card card-default">
                                        <div className="card-header border-0">
                                            <h5 className="mb-0">First Vaccination</h5>
                                        </div>
                                        <div className="card-body">
                                            <a href="">+ Register vaccination</a>
                                        </div>
                                    </div>
                                </div>
                                {/* E: Link to Register First Vaccination */}
                                {/* S: First Vaccination Box (Registered) */}
                                <div className="col-md-4">
                                    <div className="card card-default">
                                        <div className="card-header border-0">
                                            <h5 className="mb-0">First Vaccination</h5>
                                        </div>
                                        <div className="card-body p-0">
                                            <table className="table table-striped mb-0">
                                                <tbody>
                                                    <tr>
                                                        <th>Status</th>
                                                        <td className="text-muted">
                                                            <span className="badge badge-info">Registered</span>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Date</th>
                                                        <td className="text-muted">October 27, 2021</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Spot</th>
                                                        <td className="text-muted">Usamah Hospital</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Vaccine</th>
                                                        <td className="text-muted">-</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Vaccinator</th>
                                                        <td className="text-muted">-</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                                {/* S: First Vaccination Box (Registered) */}
                                {/* S: First Vaccination Box (Done) */}
                                <div className="col-md-4">
                                    <div className="card card-default">
                                        <div className="card-header border-0">
                                            <h5 className="mb-0">First Vaccination</h5>
                                        </div>
                                        <div className="card-body p-0">
                                            <table className="table table-striped mb-0">
                                                <tbody>
                                                    <tr>
                                                        <th>Status</th>
                                                        <td className="text-muted">
                                                            <span className="badge badge-primary">Vaccinated</span>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Date</th>
                                                        <td className="text-muted">October 27, 2021</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Spot</th>
                                                        <td className="text-muted">Usamah Hospital</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Vaccine</th>
                                                        <td className="text-muted">Sinovac</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Vaccinator</th>
                                                        <td className="text-muted">Dr. Raina Pradipta</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                                {/* S: First Vaccination Box (Done) */}
                            </div>
                            <div className="row">
                                {/* S: Link to Register Second Vaccination */}
                                <div className="col-md-4">
                                    <div className="card card-default">
                                        <div className="card-header border-0">
                                            <h5 className="mb-0">Second Vaccination</h5>
                                        </div>
                                        <div className="card-body">
                                            <a href="">+ Register vaccination</a>
                                        </div>
                                    </div>
                                </div>
                                {/* E: Link to Register Second Vaccination */}
                                {/* S: Second Vaccination Box (Registered) */}
                                <div className="col-md-4">
                                    <div className="card card-default">
                                        <div className="card-header border-0">
                                            <h5 className="mb-0">Second Vaccination</h5>
                                        </div>
                                        <div className="card-body p-0">
                                            <table className="table table-striped mb-0">
                                                <tbody>
                                                    <tr>
                                                        <th>Status</th>
                                                        <td className="text-muted">
                                                            <span className="badge badge-info">Registered</span>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Date</th>
                                                        <td className="text-muted">October 27, 2021</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Spot</th>
                                                        <td className="text-muted">Usamah Hospital</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Vaccine</th>
                                                        <td className="text-muted">-</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Vaccinator</th>
                                                        <td className="text-muted">-</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                                {/* S: Second Vaccination Box (Registered) */}
                                {/* S: Second Vaccination Box (Done) */}
                                <div className="col-md-4">
                                    <div className="card card-default">
                                        <div className="card-header border-0">
                                            <h5 className="mb-0">Second Vaccination</h5>
                                        </div>
                                        <div className="card-body p-0">
                                            <table className="table table-striped mb-0">
                                                <tbody>
                                                    <tr>
                                                        <th>Status</th>
                                                        <td className="text-muted">
                                                            <span className="badge badge-primary">Vaccinated</span>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Date</th>
                                                        <td className="text-muted">October 27, 2021</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Spot</th>
                                                        <td className="text-muted">Usamah Hospital</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Vaccine</th>
                                                        <td className="text-muted">Sinovac</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Vaccinator</th>
                                                        <td className="text-muted">Dr. Raina Pradipta</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                                {/* S: Second Vaccination Box (Done) */}
                            </div>
                        </div>
                    </section>
                    {/* E: List Vaccination Section */}
                </div>
            </main>

        </div>
    )
}

export default Dashboard