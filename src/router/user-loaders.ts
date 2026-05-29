import type { LoaderFunctionArgs } from "react-router-dom";

export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string };
}

export async function fetchUsers(signal?: AbortSignal): Promise<User[]> {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users`, { signal });
  if (!res.ok) throw new Error(`Failed to load users (HTTP ${res.status})`);
  return res.json() as Promise<User[]>;
}

export async function fetchUserById(
  id: string,
  signal?: AbortSignal
): Promise<User> {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users/${id}`, {
    signal,
  });
  if (!res.ok) throw new Error(`Failed to load user (HTTP ${res.status})`);
  return res.json() as Promise<User>;
}

export async function usersLoader({ request }: LoaderFunctionArgs) {
  try {
    return await fetchUsers(request.signal);
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new Response("Failed to load users", { status: 500 });
  }
}

export async function userLoader({
  params,
  request,
}: LoaderFunctionArgs) {
  if (!params.id) {
    throw new Response("User id is required", { status: 400 });
  }

  try {
    return await fetchUserById(params.id, request.signal);
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new Response("User not found", { status: 404 });
  }
}