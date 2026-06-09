import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleSession = (session) => {
      const spoofedRole = localStorage.getItem('titan_bypass_role');
      if (!session && spoofedRole) {
        // Bypass auth with dummy session based on selected role
        const dummyUser = { 
          id: `bypass-${spoofedRole}`, 
          email: `${spoofedRole}@titan.com`,
          user_metadata: { role: spoofedRole }
        };
        setSession({ user: dummyUser });
        setUser(dummyUser);
      } else if (session) {
        setSession(session);
        setUser(session.user);
      } else {
        setSession(null);
        setUser(null);
      }
      setLoading(false);
    };

    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => handleSession(session));

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => handleSession(session));

    return () => subscription.unsubscribe();
  }, []);

  const mockLogin = (role) => {
    localStorage.setItem('titan_bypass_role', role);
    window.location.href = '/';
  };

  const signOut = async () => {
    localStorage.removeItem('titan_bypass_role');
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  const value = {
    session,
    user,
    loading,
    mockLogin,
    signOut,
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
