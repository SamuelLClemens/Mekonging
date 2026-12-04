// The route planner's chosen destination, shared between the eager Home city card (which sets it
// before opening #route) and the lazy route screen (which reads it). It lives here so neither side
// imports the other.
export const planTarget = { to: '' };
