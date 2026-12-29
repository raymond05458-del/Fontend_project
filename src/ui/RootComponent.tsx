import {Outlet} from "@tanstack/react-router";
import {useEffect, useState} from "react";
import type {UserData} from "../data/userData.ts";
import {onAuthStateChanged} from "../authService/firebaseAuthService.ts";
import {UserContext} from "../context/UserContext.tsx";

export default function RootComponent() {
    const [loginUser,setLoginUser] = useState<UserData | null | undefined>(undefined);

    useEffect(()=>{
        onAuthStateChanged(setLoginUser);
    },[]);

    return (
    <>
        <UserContext value={loginUser}>
            <Outlet />
        </UserContext>
    </>
    )
}