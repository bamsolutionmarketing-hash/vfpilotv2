export default function AdminPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="glass rounded-2xl p-4">
          <div className="text-3xl font-bold">-</div>
          <div className="text-sm text-surface-400">Users</div>
        </div>
        <div className="glass rounded-2xl p-4">
          <div className="text-3xl font-bold">-</div>
          <div className="text-sm text-surface-400">Articles</div>
        </div>
        <div className="glass rounded-2xl p-4">
          <div className="text-3xl font-bold">-</div>
          <div className="text-sm text-surface-400">IB Programs</div>
        </div>
        <div className="glass rounded-2xl p-4">
          <div className="text-3xl font-bold">-</div>
          <div className="text-sm text-surface-400">Rewards</div>
        </div>
      </div>

      <p className="text-surface-400">
        Admin CMS for managing content, users, and settings.
      </p>
    </div>
  )
}
