import Menu from "@/components/menu/Menu";
import "./dashboard.css";
import Navbar from "@/components/navbar/Navbar";
export default function DashboardLayout({ children }) {
  return (
    <div className="dash-container">
        <div className="dash-left">
          <Navbar />
          {children}
            
        </div>
        <div className="dash-right"><Menu /></div>
    </div>
  );
}
