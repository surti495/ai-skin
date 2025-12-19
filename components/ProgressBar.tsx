interface ProgressBarProps {
  value: number
  severity: 'low' | 'medium' | 'high'
}

export default function ProgressBar({ value, severity }: ProgressBarProps) {
  const getColor = () => {
    switch (severity) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Severity</span>
        <span className="font-medium text-gray-900">{value}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${getColor()}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}