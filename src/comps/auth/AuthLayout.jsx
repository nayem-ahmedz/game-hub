import { Outlet } from "react-router";

export default function AuthLayout() {

    return (
        <section>
            <Outlet />
        </section>
    );
}