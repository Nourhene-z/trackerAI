import ChartClics from './ChartClics'
import WebHistoryTable from './WebHistoryTable'

const Dashboard = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Tableau de bord</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="col-span-1">
          <ChartClics />
        </div>
        <div className="col-span-1">
          <WebHistoryTable />
        </div>
      </div>
    </div>
  )
}

export default Dashboard 