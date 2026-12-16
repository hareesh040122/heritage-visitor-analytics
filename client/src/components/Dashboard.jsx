
import Sidebar from './Sidebar'
import Header from './Header'
import StatCard from './StatCard'

function Dashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="main-content">
        <Header />

        <section className="stats-container">
          <StatCard
            title="Total Visitors"
            value="250"
            description="Visitors recorded"
          />

          <StatCard
            title="Total Galleries"
            value="12"
            description="Available galleries"
          />

          <StatCard
            title="Average Visit Duration"
            value="45 min"
            description="Average visitor time"
          />
        </section>
      </main>
    </div>
  )
}

export default Dashboard
