"use client";

import React, { useState, useEffect } from "react";
import "./users.css";
import {
  deleteUser,
  approveUser,
  updateUserRole,
  getUsers,
} from "@/app/actions/users";
import { useRouter } from "next/navigation";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadingStates, setLoadingStates] = useState({});
  const router = useRouter();

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
      setError("");
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // ✅ SAFE DATE
  const getTime = (date) => {
    if (!date) return null;
    return typeof date === 'number' ? date : new Date(date).getTime();
  };

  // Helper to check if profile is completed
  const isProfileCompleted = (user) => {
    // Check if profileCompleted field exists and is true
    if (user.profileCompleted !== undefined) {
      return user.profileCompleted === true;
    }
    // If field doesn't exist, check required fields
    return !!(user.nom && user.prenom && user.identifiant);
  };

  // 🎨 COLOR LOGIC
  const getRowClass = (user) => {
    const createdAt = getTime(user.createdAt);
    if (!createdAt) return "";

    const diffHours = (Date.now() - createdAt) / (1000 * 60 * 60);
    const profileCompleted = isProfileCompleted(user);

    if (!profileCompleted && diffHours >= 2) return "row-orange";
    if (profileCompleted && !user.approved && diffHours >= 24)
      return "row-yellow";

    return "";
  };

  // 🗑 DELETE
  const handleDeleteUser = async (id) => {
    if (!confirm("هل تريد حذف هذا المستخدم؟")) return;

    // Optimistic update
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setLoadingStates(prev => ({ ...prev, [id]: true }));

    const res = await deleteUser(id);

    if (!res.success) {
      alert("Failed to delete user. Refreshing...");
      await fetchUsers(); // Refresh data on failure
    }
    setLoadingStates(prev => ({ ...prev, [id]: false }));
  };

  // 🔄 CHANGE ROLE
  const changeRole = async (id, newRole) => {
    // Optimistic update
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, role: newRole } : user
      )
    );
    setLoadingStates(prev => ({ ...prev, [id]: true }));

    const res = await updateUserRole(id, newRole);

    if (!res.success) {
      alert("Failed to update role. Refreshing...");
      await fetchUsers(); // Refresh data on failure
    }
    setLoadingStates(prev => ({ ...prev, [id]: false }));
  };

  // ✅ APPROVE USER
  const handleApproveUser = async (id) => {
    // Optimistic update
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, approved: true } : u
      )
    );
    setLoadingStates(prev => ({ ...prev, [id]: true }));

    const res = await approveUser(id);

    if (!res.success) {
      alert("Failed to approve user. Refreshing...");
      await fetchUsers(); // Refresh data on failure
    }
    setLoadingStates(prev => ({ ...prev, [id]: false }));
  };

  // 🧼 SAFE VALUE
  const safe = (value) => value || "-";

  if (loading) {
    return (
      <div className="users-container">
        <h2>قائمة المستخدمين</h2>
        <p className="status-text">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="users-container">
        <h2>قائمة المستخدمين</h2>
        <p className="status-text error">{error}</p>
      </div>
    );
  }

  return (
    <div className="users-container">
      <h2>قائمة المستخدمين</h2>

      {!users.length ? (
        <p className="status-text">No users found</p>
      ) : (
        <>
         
          
          <table className="users-table">
            <thead>
              <tr>
                <th>#</th>
                <th>الاسم</th>
                <th>اللقب</th>
                <th>البريد الإلكتروني</th>
                <th>المعرف</th>
                <th>الدور</th>
                <th>الموافقة</th>
                <th>تغيير الدور</th>
                <th>حذف</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => {
                const profileCompleted = isProfileCompleted(user);
                const isLoading = loadingStates[user.id];
                
                return (
                  <tr key={user.id || index} className={getRowClass(user)}>
                    <td>{index + 1}</td>
                    <td>{safe(user.nom)}</td>
                    <td>{safe(user.prenom)}</td>
                    <td>{safe(user.email)}</td>
                    <td>{safe(user.identifiant)}</td>
                    <td>{safe(user.role)}</td>

                    {/* APPROVE */}
                    <td>
                      <button
                        className="approve-btn"
                        disabled={!profileCompleted || user.approved || isLoading}
                        onClick={() => handleApproveUser(user.id)}
                      >
                        {isLoading ? "جاري..." :
                          user.approved
                            ? "مفعل"
                            : !profileCompleted
                            ? "غير مكتمل"
                            : "غير مفعل"}
                      </button>
                    </td>

                    {/* ROLE */}
                    <td>
                      <select
                        value={user.role || "user"}
                        onChange={(e) =>
                          changeRole(user.id, e.target.value)
                        }
                        disabled={isLoading}
                      >
                        <option value="user">مستخدم</option>
                        <option value="manager">إداري</option>
                        <option value="admin">أدمين</option>
                        <option value="professeur">أستاذ</option>
                      </select>
                    </td>

                    {/* DELETE */}
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteUser(user.id)}
                        disabled={isLoading}
                      >
                        {isLoading ? "جاري..." : "حذف"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default Users;