import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AppLayout() {
  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden', background:'#0B0C0E' }}>
      <Sidebar />
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <Topbar />
        <main style={{ flex:1, overflowY:'auto', padding:28 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
