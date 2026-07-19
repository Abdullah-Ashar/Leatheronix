import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/AdminDashboard.css";


const AdminDashboard = () => {

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);


  useEffect(() => {

    if (!user || user.role !== "admin") {
      navigate("/");
      return;
    }


    const fetchStats = async () => {

      try {

        const res = await fetch("/api/analytics", {
          headers:{
            Authorization:`Bearer ${user.token}`
          }
        });


        const data = await res.json();


        if(res.ok){

          setStats(data.stats);

        }else{

          setStats({
            totalOrders:0,
            totalProducts:0,
            totalUsers:0,
            totalRevenue:0
          });

        }


      }catch(error){

        console.log(error);

        setStats({
          totalOrders:0,
          totalProducts:0,
          totalUsers:0,
          totalRevenue:0
        });

      }

    };


    fetchStats();


  },[user,navigate]);




  return (

    <div className="admin-container">


      <div className="admin-header">

        <h1>
          Admin Dashboard
        </h1>

        <p>
          Welcome back, <strong>{user?.name}</strong>
        </p>

      </div>





      {
        stats ?

        (

          <div className="stats-grid">


            <div className="stat-card">
              <h4>Total Orders</h4>
              <span>{stats.totalOrders}</span>
            </div>



            <div className="stat-card">
              <h4>Total Products</h4>
              <span>{stats.totalProducts}</span>
            </div>



            <div className="stat-card">
              <h4>Total Users</h4>
              <span>{stats.totalUsers}</span>
            </div>



            <div className="stat-card">
              <h4>Total Revenue</h4>
              <span>
                ₹{Number(stats.totalRevenue || 0).toFixed(2)}
              </span>
            </div>



          </div>


        )

        :

        (

          <h3 className="loading">
            Loading metrics...
          </h3>

        )

      }






      <div className="controls">


        <h2>
          Administrative Controls
        </h2>



        <div className="button-group">


          <button 
          className="btn"
          onClick={()=>navigate("/admin/add-product")}
          >
            + Add Product
          </button>




          <button 
          className="btn"
          onClick={()=>navigate("/admin/products")}
          >
            📦 Manage Products
          </button>




          <button 
          className="btn"
          onClick={()=>navigate("/admin/orders")}
          >
            🚚 Manage Orders
          </button>




          <button 
          className="btn"
          onClick={()=>navigate("/admin/users")}
          >
            👥 Users Directory
          </button>



        </div>


      </div>



    </div>

  );

};


export default AdminDashboard;