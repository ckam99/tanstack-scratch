import { createFileRoute } from '@tanstack/react-router'
import Sidebar from '../../shared/ui/Sidebar'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="min-h-screen  bg-gradient-to-b from-gray-100 to-gray-200 flex font-normal">
    <div className=" bg-white fixed">
        <Sidebar />
    </div>
    <div className="flex-1 p-8 ml-80">
       Welcome
    </div>
  </div>
}
