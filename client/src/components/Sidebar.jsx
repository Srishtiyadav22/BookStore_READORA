import { useState } from "react";
import "./Sidebar.css";

function Sidebar() {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div className="sidebar">
      <h3 className="sidebar-title">Bookstore Home</h3>

      <ul className="main-list">
        <li onClick={() => toggleMenu("professional")} className="main-item">
          Professional Books ▾
        </li>
        {openMenu === "professional" && (
          <ul className="sub-list">
            <li>Banking & Insurance</li>
            <li>Corporate Laws</li>
            <li>Insolvency & Bankruptcy</li>
            <li>GST</li>
            <li>Income Tax</li>
            <li>Customs</li>
          </ul>
        )}

        <li onClick={() => toggleMenu("bare")} className="main-item">
          Bare Acts ▾
        </li>
        {openMenu === "bare" && (
          <ul className="sub-list">
            <li>GST Bare Act</li>
            <li>Income Tax Act</li>
            <li>Companies Act</li>
            <li>Labour Law</li>
          </ul>
        )}

        <li onClick={() => toggleMenu("journals")} className="main-item">
          Journals ▾
        </li>
        {openMenu === "journals" && (
          <ul className="sub-list">
            <li>GST Law Times</li>
            <li>Excise Law Times</li>
            <li>Corporate Law Reporter</li>
          </ul>
        )}

        <li onClick={() => toggleMenu("cert")} className="main-item">
          Certification Course ▾
        </li>
        {openMenu === "cert" && (
          <ul className="sub-list">
            <li>Online Courses</li>
            <li>Recorded Classes</li>
            <li>Live Batches</li>
          </ul>
        )}

        <li className="main-item">General Reading</li>
        <li className="main-item">Academic Books</li>
        <li className="main-item">eProducts</li>
      </ul>

      <hr />

      <h4 className="sidebar-subtitle">Quick Links</h4>
      <ul className="sub-list">
        <li>Pre Order</li>
        <li>Latest Releases</li>
        <li>Featured</li>
        <li>Bestsellers</li>
        <li>New Arrivals</li>
      </ul>
    </div>
  );
}

export default Sidebar;



