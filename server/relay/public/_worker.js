// A second hostname for the same room service. No redirect, credentials or independent room state.
export default {
  fetch(request, env) {
    return env.ARENA.fetch(request);
  },
};
