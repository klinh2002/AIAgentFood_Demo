import {
    Routes,
    Route,
    Navigate,
} from 'react-router-dom';

import MainLayout
    from '../layouts/MainLayout';

import ChatbotPage
    from '../pages/chatbot';

import DashboardPage
    from '../pages/dashboard';

import HealthProfilePage
    from '../pages/health-profile';

import MealPlanPage
    from '../pages/meal-plan';

import FoodRecordPage
    from '../pages/food-record';

import LoginPage
    from '../pages/login';

import RegisterPage
    from '../pages/register';

import ProfilePage
    from '../pages/profile';
import ProtectedRoute from "../componants/ProtectedRoute.tsx";



export default function Router() {

    return (
        <Routes>

            {/* 默认跳转 */}
            <Route
                path='/'
                element={
                    <Navigate to='/dashboard' />
                }
            />

            {/* 需要登录 */}
            <Route
                element={
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    path='/chatbot'
                    element={
                        <ChatbotPage />
                    }
                />

                <Route
                    path='/dashboard'
                    element={
                        <DashboardPage />
                    }
                />

                <Route
                    path='/meal-plan'
                    element={
                        <MealPlanPage />
                    }
                />

                <Route
                    path='/food-record'
                    element={
                        <FoodRecordPage />
                    }
                />

                <Route
                    path='/health-profile'
                    element={
                        <HealthProfilePage />
                    }
                />

                <Route
                    path='/profile'
                    element={
                        <ProfilePage />
                    }
                />

            </Route>

            {/* 登录 */}
            <Route
                path='/login'
                element={<LoginPage />}
            />

            {/* 注册 */}
            <Route
                path='/register'
                element={<RegisterPage />}
            />

        </Routes>
    );
}
