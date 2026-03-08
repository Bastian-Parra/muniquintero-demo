import Cookies from 'js-cookie'
import { createContext, useContext, useEffect, useState } from 'react'
import {registerAPI, loginAPI, verifyTokenAPI} from '../api/auth.js'
export const AuthContext = createContext()
const isPortfolioDemo = import.meta.env.VITE_PORTFOLIO_DEMO === 'true'

const createDemoUser = (role = 'SUPERVISOR') => ({
    id: role === 'SUPERVISOR' ? 101 : 202,
    id_rol: role === 'SUPERVISOR' ? 1 : 2,
    name: role === 'SUPERVISOR' ? 'Supervisor Demo' : 'Operador Demo',
    username: role === 'SUPERVISOR' ? 'supervisor.demo@portfolio.local' : 'cenco.demo@portfolio.local',
    role
})

export const useAuth = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }

    return context
}

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [loading, setLoading] = useState(true)
    const [errors, setErrors] = useState([])

    const register = async (user) => {
        if (isPortfolioDemo) {
            const demoUser = createDemoUser(user?.role || 'SUPERVISOR')
            Cookies.set('token', 'demo-token')
            setUser(demoUser)
            setIsAuthenticated(true)
            return
        }

        try {
            const res = await registerAPI(user)
            Cookies.set("token", res.data.token)
            setUser(res.data)
            setIsAuthenticated(true)
        } catch (error) {
            setErrors(error.response.data)
        }
    }

    const login = async (user) => {
        if (isPortfolioDemo) {
            const demoUser = createDemoUser(user?.role || 'SUPERVISOR')
            Cookies.set('token', 'demo-token')
            setIsAuthenticated(true)
            setUser(demoUser)
            return
        }

        try {
            const res = await loginAPI(user)
            Cookies.set("token", res.data.token)
            setIsAuthenticated(true)
            setUser(res.data)
        } catch (error) {
            if(Array.isArray(error.response.data)){
                return setErrors(error.response.data)
            }
            setErrors([error.response.data.message])
        }
    }

    const logout = async () => {
        Cookies.remove("token")
        setIsAuthenticated(false)
        setUser(null)
    }

    useEffect(() => {
        async function checkLogin() {
            if (isPortfolioDemo) {
                const token = Cookies.get('token')

                if (!token) {
                    setIsAuthenticated(false)
                    setUser(null)
                    setLoading(false)
                    return
                }

                setIsAuthenticated(true)
                setUser(createDemoUser('SUPERVISOR'))
                setLoading(false)
                return
            }

            const token = Cookies.get('token'); // Accede directamente a la cookie 'token'
            
            if (!token) {
                setIsAuthenticated(false);
                setLoading(false);
                return setUser(null);
            }
            try {
                const res = await verifyTokenAPI(token);
                if (!res.data) {
                    setIsAuthenticated(false);
                    setLoading(false);
                    return;
                }
                setIsAuthenticated(true);
                setUser(res.data);
                setLoading(false);
            } catch (error) {
                console.log('Error al verificar el token:', error.response?.data || error.message)
                setIsAuthenticated(false);
                setLoading(false);
                setUser(null);
            }
        }
        checkLogin();
    }, []);

    useEffect(() => {
        if(errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([])
            }, 5000)
            return () => clearTimeout(timer)
        }
    }, [errors])

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                errors,
                loading,
                register,
                login,
                logout,
                setErrors
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

