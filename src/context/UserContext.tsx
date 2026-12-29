import {createContext} from "react";
import type {UserData} from "../data/userData.ts";

export const UserContext= createContext<UserData | null | undefined >(undefined);