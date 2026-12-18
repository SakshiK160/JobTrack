
import React, { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  Settings,
  Search,
  Bell,
  Plus,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  MapPin,
  MoreHorizontal,
  X
} from 'lucide-react'

function App() {
  const [applications, setApplications] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // Load applications from MongoDB
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/applications'
        )

        const result = await response.json()

        if (result.success) {
          setApplications(result.data)
        } else {
          setError('Could not load applications.')
        }
      } catch (error) {
        setError('Server connection failed. Please check your backend.')
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  // Add new application
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const formData = new FormData(e.target)

    const newApplication = {
      company: formData.get('company'),
      position: formData.get('position'),
      location: formData.get('location'),
      status: formData.get('status'),
      jobUrl: formData.get('jobUrl'),
      notes: formData.get('notes')
    }

    try {
      const response = await fetch(
        'http://localhost:5000/api/applications',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newApplication)
        }
      )

      const result = await response.json()

      if (response.ok && result.success) {
        setApplications((prev) => [result.data, ...prev])
        setShowForm(false)
        e.target.reset()
        alert('Application added successfully!')
      } else {
        setError(
          result.message ||
          'Could not save application. Please check the details.'
        )
      }
    } catch (error) {
      setError('Server connection failed. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const totalApplications = applications.length

  const appliedCount = applications.filter(
    (app) => app.status === 'Applied'
  ).length

  const interviewCount = applications.filter(
    (app) => app.status === 'Interview'
  ).length

  const offerCount = applications.filter(
    (app) => app.status === 'Offer'
  ).length

  const getDate = (application) => {
    const date = application.appliedDate || application.createdAt

    if (!date) return '-'

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const getColor = (status) => {
    const colors = {
      Applied: 'blue',
      Interview: 'purple',
      Offer: 'green',
      Rejected: 'red'
    }

    return colors[status] || 'blue'
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">J</div>
          <span>JobTrack</span>
        </div>

        <p className="menu-label">MENU</p>

        <nav className="navigation">
          <a className="nav-item active" href="#dashboard">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a className="nav-item" href="#applications">
            <BriefcaseBusiness size={19} />
            Applications
          </a>

          <a className="nav-item" href="#calendar">
            <CalendarDays size={19} />
            Calendar
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#settings">
            <Settings size={19} />
            Settings
          </a>

          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <strong>My Account</strong>
              <small>Job Seeker</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's your job search overview.</p>
          </div>

          <div className="top-actions">
            <button className="icon-button" aria-label="Search">
              <Search size={19} />
            </button>

            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>

            <div className="avatar">U</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <h1>Track your career journey.</h1>
            <p>
              Stay organized and take the next step towards your dream job.
            </p>
          </div>

          <button
            className="add-button"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={19} />
            Add Application
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Applications</span>
              <BriefcaseBusiness className="stat-icon blue" />
            </div>
            <h2>{totalApplications}</h2>
            <p>
              <TrendingUp size={15} />
              Your job search activity
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Applied</span>
              <Clock className="stat-icon orange" />
            </div>
            <h2>{appliedCount}</h2>
            <p>Applications submitted</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Interviews</span>
              <Users className="stat-icon purple" />
            </div>
            <h2>{interviewCount}</h2>
            <p>Interview opportunities</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Offers</span>
              <CheckCircle className="stat-icon green" />
            </div>
            <h2>{offerCount}</h2>
            <p>Offers received</p>
          </div>
        </section>

        <section className="applications-section" id="applications">
          {showForm && (
            <div className="application-form">
              <div className="section-heading">
                <h2>Add New Application</h2>

                <button
                  type="button"
                  className="more-button"
                  onClick={() => setShowForm(false)}
                  aria-label="Close form"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  required
                />

                <input
                  type="text"
                  name="position"
                  placeholder="Job Position"
                  required
                />

                <input
                  type="text"
                  name="location"
                  placeholder="Location"
                />

                <select name="status" defaultValue="Applied">
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <input
                  type="url"
                  name="jobUrl"
                  placeholder="Job URL (optional)"
                />

                <textarea
                  name="notes"
                  placeholder="Notes (optional)"
                  rows="3"
                />

                <button type="submit" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Application'}
                </button>
              </form>
            </div>
          )}

          <div className="section-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Keep track of your latest job applications.</p>
            </div>

            <button
              className="view-button"
              onClick={() => setShowForm(!showForm)}
            >
              <Plus size={16} />
              Add Application
            </button>
          </div>

          {error && <p className="error-message">{error}</p>}

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>COMPANY & POSITION</th>
                  <th>LOCATION</th>
                  <th>DATE APPLIED</th>
                  <th>STATUS</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5">Loading applications...</td>
                  </tr>
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan="5">
                      No applications yet. Click Add Application to get started.
                    </td>
                  </tr>
                ) : (
                  applications.map((application) => (
                    <tr key={application._id}>
                      <td>
                        <div className="company-cell">
                          <div
                            className={`company-logo ${getColor(application.status)}`}
                          >
                            {application.company.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <strong>{application.company}</strong>
                            <small>{application.position}</small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="location">
                          <MapPin size={14} />
                          {application.location || '-'}
                        </span>
                      </td>

                      <td>{getDate(application)}</td>

                      <td>
                        <span
                          className={`status ${application.status.toLowerCase()}`}
                        >
                          {application.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="more-button"
                          aria-label="More options"
                        >
                          <MoreHorizontal size={19} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="footer">
          © 2026 JobTrack. Keep moving towards your dream career.
        </footer>
      </main>
    </div>
  )
}

export default App
