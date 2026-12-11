// import { useState } from 'react';
// import './App.css';

// function App() {
//   const [isSignup, setIsSignup] = useState(false);

//   return (
//     <div className="login-page">

//       <div className="brand-section">
//         <h1>Eventify<span>.</span></h1>
//         <p className="tagline">Create. Manage. Celebrate.</p>

//         <h2>
//           {isSignup
//             ? 'Start Creating Amazing Events.'
//             : 'Make Every Event Unforgettable.'}
//         </h2>

//         <p className="description">
//           Manage your events, connect with participants
//           and create amazing experiences — all in one place.
//         </p>

//         <div className="feature">✓ Create and manage events</div>
//         <div className="feature">✓ Easy participant registration</div>
//         <div className="feature">✓ Track your event performance</div>
//       </div>

//       <div className="form-section">
//         <div className="login-card">

//           <h2>{isSignup ? 'Create Account' : 'Welcome Back!'}</h2>

//           <p className="subheading">
//             {isSignup
//               ? 'Register your organization on Eventify'
//               : 'Login to your organization account'}
//           </p>

//           <form onSubmit={(e) => e.preventDefault()}>

//             {isSignup && (
//               <>
//                 <label>Organization Name</label>
//                 <input type="text" placeholder="Enter organization name" required />

//                 <label>Phone Number</label>
//                 <input type="tel" placeholder="Enter phone number" required />

//                 <label>Organization Description</label>
//                 <textarea placeholder="Tell us about your organization" rows="3" required />

//                 <label>Organization Logo</label>
//                 <input type="file" accept="image/*" />
//               </>
//             )}

//             <label>Email Address</label>
//             <input type="email" placeholder="Enter your email" required />

//             <label>Password</label>
//             <input type="password" placeholder="Enter password" required />

//             <button type="submit">
//               {isSignup ? 'Create Account' : 'Login to Dashboard'}
//             </button>

//           </form>

//           <p className="signup-text">
//             {isSignup
//               ? 'Already have an account?'
//               : "Don't have an account?"}

//             <a
//               href="#account"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setIsSignup(!isSignup);
//               }}
//             >
//               {isSignup ? ' Login' : ' Sign Up'}
//             </a>
//           </p>

//           <p className="footer-text">
//             © 2026 Eventify. All rights reserved.
//           </p>

//         </div>
//       </div>

//     </div>
//   );
// }

// export default App;
import { useState } from 'react';
import './App.css';

function App() {
  const [page, setPage] = useState('login');

  const [organization, setOrganization] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    description: ''
  });

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [events, setEvents] = useState([]);
  function handleCreateEvent(e) {
  e.preventDefault();

  const formData = new FormData(e.target);

  const newEvent = {
    id: Date.now(),
    name: formData.get('eventName'),
    description: formData.get('description'),
    category: formData.get('category'),
    date: formData.get('date'),
    startTime: formData.get('startTime'),
    endTime: formData.get('endTime'),
    venue: formData.get('venue'),
    type: formData.get('type')
  };

  setEvents([...events, newEvent]);

  alert('Event created successfully!');
  setPage('dashboard');
}

const handleSignup = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://127.0.0.1:8000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: organization.name,
        email: organization.email,
        phone: organization.phone,
        password: organization.password,
        description: organization.description
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.detail || "Signup failed");
      return;
    }

    alert("Organization registered successfully!");
    setPage("login");

  } catch (error) {
    console.error("Signup Error:", error);
    alert("Signup Error: " + error.message);
  }
};
  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://127.0.0.1:8000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("access_token", data.access_token);
      setPage("dashboard");
    } else {
      alert(data.detail || "Invalid email or password");
    }
  } catch (error) {
    console.error("Login Error:", error);
    alert("Unable to connect to server");
  }
};
  if (page === 'dashboard') {
    return (
      <div className="dashboard">

        <aside className="sidebar">
          <h2>Eventify<span>.</span></h2>
          <p className="sidebar-title">MAIN MENU</p>
          <button className="menu-active">▦ Dashboard</button>
          <button>▣ My Events</button>
          <button>♙ Participants</button>
          <button>⚙ Settings</button>

          <button
            className="logout-btn"
            onClick={() => setPage('login')}
          >
            ↪ Logout
          </button>
        </aside>

        <main className="dashboard-main">
          <header className="dashboard-header">
            <div>
              <h2>Dashboard</h2>
              <p>Welcome to your Eventify workspace!</p>
            </div>
            <button
              className="create-btn"
              onClick={() => setPage('create-event')}
            >
              + Create New Event
            </button>
          </header>

          <div className="stats-grid">
            <div className="stat-card">
              <p>Total Events</p>
              <h2>{events.length}</h2>
              <span>All events created</span>
            </div>

            <div className="stat-card">
              <p>Active Events</p>
              <h2>{events.length}</h2>
              <span>Currently published</span>
            </div>

            <div className="stat-card">
              <p>Total Registrations</p>
              <h2>{events.length}</h2>
              <span>All participants</span>
            </div>
          </div>

          <div className="dashboard-content">
           
            <section className="event-panel">
  <h3>Upcoming Events</h3>

  {events.length === 0 ? (
    <div className="empty-state">
      <div className="empty-icon">📅</div>
      <h3>No events yet</h3>
      <p>Create your first event to get started.</p>

      <button
        className="create-btn"
        onClick={() => setPage('create-event')}
      >
        Create Event
      </button>
    </div>
  ) : (
    events.map(event => (
      <div className="stat-card" key={event.id}>
        <h3>{event.name}</h3>
        <p>{event.description}</p>
        <p>📅 {event.date}</p>
        <p>📍 {event.venue}</p>
        <p>Category: {event.category}</p>
        <p>Type: {event.type}</p>
      </div>
    ))
  )}
</section>

            <section className="event-panel">
              <h3>Recent Registrations</h3>
              <div className="empty-state">
                <div className="empty-icon">♙</div>
                <h3>No registrations yet</h3>
                <p>Your participant details will appear here.</p>
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }

  if (page === 'create-event') {
    return (
      <div className="form-section">
        <div className="login-card">
          <h2>Create New Event</h2>
          <p className="subheading">Enter your basic event details</p>

         
          <form onSubmit={handleCreateEvent}>
            <label>Event </label>
            <input required placeholder="Enter event name" />

            <label>Description</label>
            <textarea required rows="3" placeholder="Describe your event" />

            <label>Category</label>
            <select required>
              <option value="">Select category</option>
              <option>Technology</option>
              <option>Education</option>
              <option>Business</option>
              <option>Sports</option>
              <option>Entertainment</option>
              <option>Other</option>
            </select>

            <label>Date</label>
            <input required type="date" />

            <label>StartTime</label>
            <input required type="time" />

            <label>EndTime</label>
            <input required type="time" />

            <label>Venue</label>
            <input required placeholder="Enter venue" />

            <label>Type</label>
            <select>
              <option>Offline</option>
              <option>Online</option>
            </select>

            <button type="submit">Save Event</button>
            <button type="button" className="back-btn"
              onClick={() => setPage('dashboard')}>
              Back to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">

      <div className="brand-section">
        <h1>Eventify<span>.</span></h1>
        <p className="tagline">Create. Manage. Celebrate.</p>

        <h2>Make Every Event Unforgettable.</h2>

        <p className="description">
          Manage your events, connect with participants
          and create amazing experiences — all in one place.
        </p>

        <div className="feature">✓ Create and manage events</div>
        <div className="feature">✓ Easy participant registration</div>
        <div className="feature">✓ Track your event performance</div>
      </div>

      <div className="form-section">
        <div className="login-card">

          <h2>{page === 'signup' ? 'Create Account' : 'Welcome Back!'}</h2>

          <p className="subheading">
            {page === 'signup'
              ? 'Register your organization on Eventify'
              : 'Login to your organization account'}
          </p>

          <form onSubmit={page === 'signup' ? handleSignup : handleLogin}>

            {page === 'signup' && (
              <>
                <label>Organization Name</label>
                <input required placeholder="Organization name"
                  value={organization.name}
                  onChange={e => setOrganization({...organization, name: e.target.value})} />

                <label>Phone Number</label>
                <input required type="tel" placeholder="Phone number"
                  value={organization.phone}
                  onChange={e => setOrganization({...organization, phone: e.target.value})} />

                <label>Description</label>
                <textarea rows="3" placeholder="Organization description"
                  value={organization.description}
                  onChange={e => setOrganization({...organization, description: e.target.value})} />

                <label>Organization Logo</label>
                <input type="file" accept="image/*" />
              </>
            )}

            <label>Email Address</label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={page === 'signup' ? organization.email : loginEmail}
              onChange={e => page === 'signup'
                ? setOrganization({...organization, email: e.target.value})
                : setLoginEmail(e.target.value)}
            />

            <label>Password</label>
            <input type="password"
  required
  minLength="8"
  placeholder="Enter password"
  value={page === 'signup' ? organization.password : undefined}
  onChange={e => {
    if (page === 'signup') {
      setOrganization({
        ...organization,
        password: e.target.value
      });
    } else {
      setLoginPassword(e.target.value);
    }
  }}
/>

            <button type="submit">
              {page === 'signup' ? 'Create Account' : 'Login to Dashboard'}
            </button>

          </form>

          <p className="signup-text">
            {page === 'signup' ? 'Already registered?' : "Don't have an account?"}
            <a href="#account" onClick={e => {
              e.preventDefault();
              setPage(page === 'signup' ? 'login' : 'signup');
            }}>
              {page === 'signup' ? ' Login' : ' Sign Up'}
            </a>
          </p>

          <p className="footer-text">© 2026 Eventify. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default App;