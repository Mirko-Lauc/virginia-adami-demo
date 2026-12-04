import { json, isLogged } from "../_lib.js";

export async function onRequestGet({ request, env }) {
  return json({ logged: await isLogged(request, env) });
}
