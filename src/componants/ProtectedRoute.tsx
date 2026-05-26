import {
    Navigate,
} from 'react-router-dom';

import {
    isLogin,
} from '../utils/auth.ts';

export default function ProtectedRoute({
                                           children,
                                       }: any) {

    if (!isLogin()) {

        return (
            <Navigate to='/login' />
        );
    }

    return children;
}
