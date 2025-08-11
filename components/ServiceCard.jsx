export default function ServiceCard({ title, description, icon }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-start gap-4">
        <div className="text-3xl text-salinas-700">{icon}</div>
        <div>
          <h3 className="font-bold text-lg text-salinas-800">{title}</h3>
          <p className="text-gray-600 mt-1">{description}</p>
        </div>
      </div>
    </div>
  )
}
